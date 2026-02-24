"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  ArrowRight,
  Clock,
  Plane,
  ArrowLeft,
  Loader2,
  CalendarDays,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Zap,
  Shield,
  Star,
  ChevronDown,
  ChevronUp,
  Gauge,
  Package,
} from "lucide-react";

interface Tier {
  tier: string;
  label: string;
  description: string;
  ratePerKg: number;
  fuelSurcharge: number;
  securitySurcharge: number;
  handlingFee: number;
  transitHours: number;
  features: string[];
}

interface Flight {
  id: string;
  flightNumber: string;
  carrier: string;
  aircraftType: string | null;
  departureTime: string;
  arrivalTime: string;
  daysOfWeek: number[];
  capacityKg: number;
  availableKg: number;
  capacityUsedPercent: number;
  availability: "available" | "filling_fast" | "limited" | "almost_full";
  origin: { code: string; city: string; country: string };
  destination: { code: string; city: string; country: string };
  tiers: Tier[];
}

interface DateFare {
  date: string;
  minRate: number;
  flightCount: number;
}

interface ApiResponse {
  flights: Flight[];
  dateFares: DateFare[];
  selectedDate: string;
  route: { origin: any; destination: any };
  totalRates: number;
}

const availabilityConfig = {
  available: {
    label: "Available",
    color: "text-green-600 dark:text-green-400",
    bg: "bg-green-100 dark:bg-green-900/40",
    border: "border-green-200 dark:border-green-800",
    icon: CheckCircle2,
    progressColor: "bg-green-500",
  },
  limited: {
    label: "Limited",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-100 dark:bg-blue-900/40",
    border: "border-blue-200 dark:border-blue-800",
    icon: Gauge,
    progressColor: "bg-blue-500",
  },
  filling_fast: {
    label: "Filling Fast",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-100 dark:bg-amber-900/40",
    border: "border-amber-200 dark:border-amber-800",
    icon: TrendingUp,
    progressColor: "bg-amber-500",
  },
  almost_full: {
    label: "Almost Full",
    color: "text-red-600 dark:text-red-400",
    bg: "bg-red-100 dark:bg-red-900/40",
    border: "border-red-200 dark:border-red-800",
    icon: AlertTriangle,
    progressColor: "bg-red-500",
  },
};

const tierIcons: Record<string, typeof Zap> = {
  standard: Package,
  express: Zap,
  priority: Star,
};

const tierColors: Record<string, string> = {
  standard: "border-slate-200 dark:border-slate-700 hover:border-slate-400",
  express: "border-blue-200 dark:border-blue-800 hover:border-blue-400 ring-blue-500/10",
  priority: "border-amber-200 dark:border-amber-800 hover:border-amber-400 ring-amber-500/10",
};

const tierBadge: Record<string, string> = {
  standard: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  express: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  priority: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
};

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedFlight, setExpandedFlight] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"price" | "departure" | "availability">("price");

  const origin = searchParams.get("origin") || "";
  const destination = searchParams.get("destination") || "";
  const weight = parseFloat(searchParams.get("weight") || "500");
  const pieces = searchParams.get("pieces") || "1";
  const dateParam = searchParams.get("date") || new Date().toISOString().split("T")[0];
  const originId = searchParams.get("originId") || "";
  const destinationId = searchParams.get("destinationId") || "";

  const [selectedDate, setSelectedDate] = useState(dateParam);

  const fetchRates = (date: string) => {
    setLoading(true);
    fetch(
      `/api/rates?origin=${origin}&destination=${destination}&weight=${weight}&date=${date}`
    )
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    if (!origin || !destination) return;
    fetchRates(selectedDate);
  }, [origin, destination, weight, selectedDate]);

  const flights = data?.flights || [];
  const dateFares = data?.dateFares || [];

  const sorted = [...flights].sort((a, b) => {
    if (sortBy === "price")
      return (a.tiers[0]?.ratePerKg || 0) - (b.tiers[0]?.ratePerKg || 0);
    if (sortBy === "departure")
      return a.departureTime.localeCompare(b.departureTime);
    // availability: most available first
    const order = { available: 0, limited: 1, filling_fast: 2, almost_full: 3 };
    return (order[a.availability] || 0) - (order[b.availability] || 0);
  });

  const calcTotal = (tier: Tier) => {
    const freight = tier.ratePerKg * weight;
    return freight + tier.fuelSurcharge + tier.securitySurcharge + tier.handlingFee;
  };

  const selectTier = (flight: Flight, tier: Tier) => {
    const params = new URLSearchParams({
      rateId: flight.id,
      carrier: flight.carrier,
      flightNumber: flight.flightNumber,
      aircraftType: flight.aircraftType || "",
      departureTime: flight.departureTime,
      arrivalTime: flight.arrivalTime,
      serviceType: tier.tier,
      serviceLabel: tier.label,
      ratePerKg: String(tier.ratePerKg),
      fuelSurcharge: String(tier.fuelSurcharge),
      securitySurcharge: String(tier.securitySurcharge),
      handlingFee: String(tier.handlingFee),
      transitHours: String(tier.transitHours),
      originId,
      destinationId,
      originCode: origin,
      destCode: destination,
      originCity: searchParams.get("originCity") || "",
      originCountry: searchParams.get("originCountry") || "",
      destCity: searchParams.get("destCity") || "",
      destCountry: searchParams.get("destCountry") || "",
      weight: String(weight),
      pieces,
      date: selectedDate,
    });
    router.push(`/shipment?${params.toString()}`);
  };

  const formatDate = (d: string) => {
    const dt = new Date(d + "T00:00:00");
    return {
      day: dt.toLocaleDateString("en-US", { weekday: "short" }),
      date: dt.toLocaleDateString("en-US", { day: "numeric", month: "short" }),
    };
  };

  const lowestFare = dateFares.length > 0 ? Math.min(...dateFares.map((f) => f.minRate)) : 0;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <button
            onClick={() => router.push("/search")}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-1"
          >
            <ArrowLeft className="h-3 w-3" /> Back to search
          </button>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            {origin}{" "}
            <ArrowRight className="inline h-5 w-5 mx-1" /> {destination}
          </h1>
          <p className="text-muted-foreground">
            {weight}kg &middot; {pieces} piece(s) &middot;{" "}
            {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
        <div className="flex gap-1 flex-wrap">
          {(["price", "departure", "availability"] as const).map((s) => (
            <Button
              key={s}
              variant={sortBy === s ? "default" : "outline"}
              size="sm"
              onClick={() => setSortBy(s)}
              className="capitalize"
            >
              {s}
            </Button>
          ))}
        </div>
      </div>

      {/* Date Fare Bar */}
      {dateFares.length > 0 && (
        <Card>
          <CardContent className="p-3">
            <div className="flex items-center gap-1">
              <CalendarDays className="h-4 w-4 text-muted-foreground mr-1" />
              <div className="flex gap-1 flex-1">
                {dateFares.map((fare) => {
                  const { day, date } = formatDate(fare.date);
                  const isSelected = fare.date === selectedDate;
                  const isLowest = fare.minRate === lowestFare && fare.flightCount > 0;
                  return (
                    <button
                      key={fare.date}
                      onClick={() => setSelectedDate(fare.date)}
                      className={`flex-1 rounded-lg px-2 py-2 text-center transition-all ${
                        isSelected
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "hover:bg-muted border border-transparent hover:border-border"
                      }`}
                    >
                      <div className="text-[10px] font-medium opacity-70">
                        {day}
                      </div>
                      <div className="text-xs font-semibold">{date}</div>
                      {fare.flightCount > 0 ? (
                        <div
                          className={`text-[10px] mt-0.5 font-bold ${
                            isSelected
                              ? "text-primary-foreground"
                              : isLowest
                                ? "text-green-600 dark:text-green-400"
                                : "text-muted-foreground"
                          }`}
                        >
                          ${fare.minRate.toFixed(2)}
                        </div>
                      ) : (
                        <div className="text-[10px] mt-0.5 text-muted-foreground">
                          —
                        </div>
                      )}
                      <div
                        className={`text-[9px] ${isSelected ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                      >
                        {fare.flightCount} flight{fare.flightCount !== 1 ? "s" : ""}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Flight Results */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : sorted.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center space-y-3">
            <Plane className="h-12 w-12 mx-auto text-muted-foreground/50" />
            <div className="text-lg font-medium">
              No flights found for this date
            </div>
            <div className="text-sm text-muted-foreground">
              Try a different date or route. Check the date bar above for
              available flights.
            </div>
            <Button variant="outline" onClick={() => router.push("/search")}>
              Search Again
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="text-sm text-muted-foreground">
            {sorted.length} flight{sorted.length !== 1 ? "s" : ""} found
          </div>

          {sorted.map((flight) => {
            const avail = availabilityConfig[flight.availability];
            const AvailIcon = avail.icon;
            const isExpanded = expandedFlight === flight.id;
            const cheapestTotal = calcTotal(flight.tiers[0]);

            return (
              <Card
                key={flight.id}
                className="transition-all hover:shadow-md overflow-hidden"
              >
                <CardContent className="p-0">
                  {/* Main flight row */}
                  <div
                    className="p-5 cursor-pointer"
                    onClick={() =>
                      setExpandedFlight(isExpanded ? null : flight.id)
                    }
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 sm:gap-5">
                        {/* Carrier + flight info */}
                        <div className="hidden sm:flex flex-col items-center min-w-[64px]">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                            <Plane className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <span className="text-[10px] font-mono font-bold mt-1 text-muted-foreground">
                            {flight.flightNumber}
                          </span>
                        </div>

                        {/* Route timeline */}
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div className="text-center">
                            <div className="text-lg sm:text-xl font-bold">
                              {flight.departureTime}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {flight.origin.code}
                            </div>
                          </div>
                          <div className="flex flex-col items-center gap-0.5 min-w-[80px] sm:min-w-[100px]">
                            <div className="text-[10px] text-muted-foreground">
                              {flight.tiers[0]?.transitHours}h transit
                            </div>
                            <div className="flex items-center w-full">
                              <div className="h-px flex-1 bg-border" />
                              <Plane className="h-3 w-3 text-primary mx-1" />
                              <div className="h-px flex-1 bg-border" />
                            </div>
                            <div className="text-[10px] text-muted-foreground">
                              {flight.aircraftType || "—"}
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg sm:text-xl font-bold">
                              {flight.arrivalTime}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {flight.destination.code}
                            </div>
                          </div>
                        </div>

                        {/* Carrier name */}
                        <div className="hidden md:block">
                          <div className="text-sm font-semibold">
                            {flight.carrier}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge className={`text-[10px] px-1.5 py-0 ${avail.bg} ${avail.color} border-0`}>
                              <AvailIcon className="h-2.5 w-2.5 mr-0.5" />
                              {avail.label}
                            </Badge>
                            <span className="text-[10px] text-muted-foreground">
                              {flight.availableKg.toLocaleString()} kg avail
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Price + expand */}
                      <div className="flex items-center gap-2 sm:gap-4">
                        <div className="text-right">
                          <div className="text-xs text-muted-foreground">
                            from
                          </div>
                          <div className="text-xl sm:text-2xl font-bold">
                            ${cheapestTotal.toFixed(0)}
                          </div>
                          <div className="text-[10px] text-muted-foreground">
                            ${flight.tiers[0]?.ratePerKg}/kg
                          </div>
                        </div>
                        <div className="flex flex-col items-center">
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-muted-foreground" />
                          )}
                          <span className="text-[9px] text-muted-foreground">
                            {isExpanded ? "Less" : "3 tiers"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Capacity bar (mobile-visible carrier info) */}
                    <div className="mt-3 md:hidden">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted sm:hidden">
                          <Plane className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold">
                            {flight.carrier}
                            <span className="text-xs font-normal text-muted-foreground ml-1 sm:hidden">{flight.flightNumber}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                        <Badge className={`text-[10px] px-1.5 py-0 ${avail.bg} ${avail.color} border-0`}>
                          <AvailIcon className="h-2.5 w-2.5 mr-0.5" />
                          {avail.label}
                        </Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Capacity progress */}
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex-1">
                        <Progress
                          value={flight.capacityUsedPercent}
                          className="h-1.5"
                        />
                      </div>
                      <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                        {flight.capacityUsedPercent}% booked
                      </span>
                    </div>
                  </div>

                  {/* Expanded: Three tier cards */}
                  {isExpanded && (
                    <div className="border-t bg-muted/30">
                      <div className="p-5">
                        <div className="grid gap-3 grid-cols-1 md:grid-cols-3">
                          {flight.tiers.map((tier, idx) => {
                            const TierIcon = tierIcons[tier.tier] || Package;
                            const total = calcTotal(tier);
                            const isPopular = idx === 1;
                            return (
                              <div
                                key={tier.tier}
                                className={`relative rounded-xl border-2 p-4 transition-all ${tierColors[tier.tier]} ${
                                  isPopular ? "ring-2 ring-blue-500/20" : ""
                                }`}
                              >
                                {isPopular && (
                                  <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] px-2">
                                    Most Popular
                                  </Badge>
                                )}
                                <div className="flex items-center gap-2 mb-3">
                                  <div
                                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${tierBadge[tier.tier]}`}
                                  >
                                    <TierIcon className="h-4 w-4" />
                                  </div>
                                  <div>
                                    <div className="font-semibold text-sm">
                                      {tier.label}
                                    </div>
                                    <div className="text-[10px] text-muted-foreground">
                                      {tier.description}
                                    </div>
                                  </div>
                                </div>

                                <div className="mb-3">
                                  <div className="text-2xl font-bold">
                                    ${total.toFixed(2)}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    ${tier.ratePerKg}/kg &middot;{" "}
                                    {tier.transitHours}h transit
                                  </div>
                                </div>

                                <Separator className="my-3" />

                                <ul className="space-y-1.5 mb-4">
                                  {tier.features.map((feat) => (
                                    <li
                                      key={feat}
                                      className="flex items-start gap-1.5 text-xs"
                                    >
                                      <CheckCircle2 className="h-3 w-3 text-green-500 mt-0.5 shrink-0" />
                                      <span>{feat}</span>
                                    </li>
                                  ))}
                                </ul>

                                <Button
                                  className="w-full gap-1"
                                  variant={isPopular ? "default" : "outline"}
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    selectTier(flight, tier);
                                  }}
                                >
                                  Select {tier.label}
                                  <ArrowRight className="h-3 w-3" />
                                </Button>
                              </div>
                            );
                          })}
                        </div>

                        {/* Price breakdown hint */}
                        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-[10px] text-muted-foreground">
                          <span>Fuel: ${flight.tiers[0]?.fuelSurcharge}</span>
                          <span>
                            Security: ${flight.tiers[0]?.securitySurcharge}
                          </span>
                          <span>
                            Handling: from ${flight.tiers[0]?.handlingFee}
                          </span>
                          <span className="text-muted-foreground/50">
                            All prices in USD
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
