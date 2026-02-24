import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const origin = searchParams.get("origin");
  const destination = searchParams.get("destination");
  const weight = parseFloat(searchParams.get("weight") || "0");
  const dateStr = searchParams.get("date"); // YYYY-MM-DD

  if (!origin || !destination) {
    return NextResponse.json(
      { error: "Origin and destination required" },
      { status: 400 }
    );
  }

  const now = new Date();
  const selectedDate = dateStr ? new Date(dateStr + "T00:00:00Z") : now;

  // Day of week: 1=Mon..7=Sun (ISO)
  const dayOfWeek =
    selectedDate.getUTCDay() === 0 ? 7 : selectedDate.getUTCDay();

  // Fetch rates for this route
  const rates = await prisma.rate.findMany({
    where: {
      origin: { code: origin },
      destination: { code: destination },
      validFrom: { lte: now },
      validTo: { gte: now },
      ...(weight > 0 ? { minWeight: { lte: weight } } : {}),
    },
    include: { origin: true, destination: true },
    orderBy: { ratePerKg: "asc" },
  });

  // Fetch flights for this route operating on the selected day
  const flights = await prisma.flight.findMany({
    where: {
      origin: { code: origin },
      destination: { code: destination },
      status: "active",
      daysOfWeek: { has: dayOfWeek },
    },
    include: { origin: true, destination: true },
  });

  // Fetch flight counts for nearby dates (±3 days) for the date fare bar
  const lowestRate =
    rates.length > 0
      ? Math.min(...rates.map((r) => Number(r.ratePerKg)))
      : 0;
  const dateFares: { date: string; minRate: number; flightCount: number }[] = [];
  for (let offset = -3; offset <= 3; offset++) {
    const d = new Date(selectedDate);
    d.setUTCDate(d.getUTCDate() + offset);
    const dow = d.getUTCDay() === 0 ? 7 : d.getUTCDay();
    const dayFlights = await prisma.flight.count({
      where: {
        origin: { code: origin },
        destination: { code: destination },
        status: "active",
        daysOfWeek: { has: dow },
      },
    });
    // Simulate date-based price variation (weekend/demand surcharge)
    const isWeekend = dow >= 6;
    const demandMultiplier = isWeekend
      ? 1.15
      : offset === 0
        ? 1.0
        : 1.0 + Math.abs(offset) * 0.02;
    dateFares.push({
      date: d.toISOString().split("T")[0],
      minRate: Math.round(lowestRate * demandMultiplier * 100) / 100,
      flightCount: dayFlights,
    });
  }

  // Build enriched flight cards with 3 service tiers each
  const enrichedFlights = flights.map((flight) => {
    // Find matching rates for this carrier, or use best available rates
    const carrierRates = rates.filter((r) =>
      r.carrier
        .toLowerCase()
        .includes(flight.carrier.split(" ")[0].toLowerCase())
    );
    const baseRate = carrierRates.length > 0 ? carrierRates[0] : rates[0];
    const baseRatePerKg = baseRate ? Number(baseRate.ratePerKg) : 3.0;
    const baseFuel = baseRate ? Number(baseRate.fuelSurcharge) : 100;
    const baseSecurity = baseRate ? Number(baseRate.securitySurcharge) : 40;
    const baseHandling = baseRate ? Number(baseRate.handlingFee) : 50;

    // Simulate capacity/availability (deterministic from flight id hash)
    const hash = flight.id
      .split("")
      .reduce((a, c) => a + c.charCodeAt(0), 0);
    const capacityUsed = (hash % 60) + 20; // 20-80%
    const availableKg = Math.round(
      Number(flight.capacityKg) * (1 - capacityUsed / 100)
    );

    let availability: "available" | "filling_fast" | "limited" | "almost_full";
    if (capacityUsed >= 75) availability = "almost_full";
    else if (capacityUsed >= 60) availability = "filling_fast";
    else if (capacityUsed >= 40) availability = "limited";
    else availability = "available";

    // Three tiers: Standard, Express, Priority
    const tiers = [
      {
        tier: "standard",
        label: "Standard",
        description: "Economical option with standard handling",
        ratePerKg: Math.round(baseRatePerKg * 100) / 100,
        fuelSurcharge: baseFuel,
        securitySurcharge: baseSecurity,
        handlingFee: baseHandling,
        transitHours: baseRate ? baseRate.transitHours + 12 : 48,
        features: [
          "Standard handling",
          "Basic tracking",
          "Standard priority loading",
        ],
      },
      {
        tier: "express",
        label: "Express",
        description: "Faster transit with priority handling",
        ratePerKg: Math.round(baseRatePerKg * 1.35 * 100) / 100,
        fuelSurcharge: baseFuel,
        securitySurcharge: baseSecurity,
        handlingFee: Math.round(baseHandling * 1.5),
        transitHours: baseRate ? baseRate.transitHours : 24,
        features: [
          "Priority handling",
          "Real-time tracking",
          "Priority loading",
          "Dedicated customer support",
        ],
      },
      {
        tier: "priority",
        label: "Priority",
        description: "Fastest delivery with premium services",
        ratePerKg: Math.round(baseRatePerKg * 1.75 * 100) / 100,
        fuelSurcharge: baseFuel,
        securitySurcharge: baseSecurity,
        handlingFee: Math.round(baseHandling * 2.0),
        transitHours: baseRate ? Math.max(baseRate.transitHours - 6, 6) : 12,
        features: [
          "First-off-aircraft priority",
          "Live GPS tracking",
          "Guaranteed slot",
          "24/7 dedicated support",
          "Temperature monitoring",
          "Priority customs clearance",
        ],
      },
    ];

    return {
      id: flight.id,
      flightNumber: flight.flightNumber,
      carrier: flight.carrier,
      aircraftType: flight.aircraftType,
      departureTime: flight.departureTime,
      arrivalTime: flight.arrivalTime,
      daysOfWeek: flight.daysOfWeek,
      capacityKg: Number(flight.capacityKg),
      availableKg,
      capacityUsedPercent: capacityUsed,
      availability,
      origin: {
        code: flight.origin.code,
        city: flight.origin.city,
        country: flight.origin.country,
      },
      destination: {
        code: flight.destination.code,
        city: flight.destination.city,
        country: flight.destination.country,
      },
      tiers,
    };
  });

  return NextResponse.json({
    flights: enrichedFlights,
    dateFares,
    selectedDate: selectedDate.toISOString().split("T")[0],
    route: {
      origin: rates[0]?.origin || flights[0]?.origin || { code: origin },
      destination:
        rates[0]?.destination ||
        flights[0]?.destination ||
        { code: destination },
    },
    totalRates: rates.length,
  });
}
