import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

function generateBookingRef(): string {
  const d = new Date();
  const yy = String(d.getFullYear()).slice(2);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const rand = String(Math.floor(Math.random() * 100000)).padStart(5, "0");
  return `CP-${yy}${mm}${dd}-${rand}`;
}

function generateAWB(): string {
  const prefix = String(Math.floor(Math.random() * 900) + 100);
  const serial = String(Math.floor(Math.random() * 90000000) + 10000000);
  return `${prefix}-${serial}`;
}

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const bookings = await prisma.booking.findMany({
    where: { userId: (session.user as any).id },
    include: { origin: true, destination: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(bookings);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await req.json();
    const userId = (session.user as any).id;
    const companyId = (session.user as any).companyId;

    const booking = await prisma.booking.create({
      data: {
        bookingRef: generateBookingRef(),
        awbNumber: generateAWB(),
        userId,
        companyId: companyId || null,
        originId: data.originId,
        destinationId: data.destinationId,
        shipmentType: data.shipmentType || "general",
        serviceType: data.serviceType || "standard",
        commodityDescription: data.commodityDescription || null,
        shipperName: data.shipperName || null,
        shipperAddress: data.shipperAddress || null,
        shipperPhone: data.shipperPhone || null,
        shipperEmail: data.shipperEmail || null,
        consigneeName: data.consigneeName || null,
        consigneeAddress: data.consigneeAddress || null,
        consigneePhone: data.consigneePhone || null,
        consigneeEmail: data.consigneeEmail || null,
        totalPieces: data.totalPieces || 1,
        totalGrossWeight: data.totalGrossWeight || 0,
        chargeableWeight: data.chargeableWeight || 0,
        ratePerKg: data.ratePerKg || 0,
        freightCharge: data.freightCharge || 0,
        fuelSurcharge: data.fuelSurcharge || 0,
        securitySurcharge: data.securitySurcharge || 0,
        handlingFee: data.handlingFee || 0,
        totalAmount: data.totalAmount || 0,
        isDangerousGoods: data.isDangerousGoods || false,
        dgClass: data.dgClass || null,
        unNumber: data.unNumber || null,
        requiresTemperatureControl: data.requiresTemperatureControl || false,
        specialInstructions: data.specialInstructions || null,
        requestedDate: data.requestedDate ? new Date(data.requestedDate) : new Date(),
        status: "confirmed",
        paymentStatus: "paid",
        paymentMethod: data.paymentMethod || "credit_card",
      },
      include: { origin: true, destination: true },
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error("Booking creation error:", error);
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
  }
}
