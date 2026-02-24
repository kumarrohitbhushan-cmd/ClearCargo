import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ConfirmationClient } from "./confirmation-client";

export const dynamic = "force-dynamic";

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ ref: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const { ref } = await params;

  const booking = await prisma.booking.findFirst({
    where: {
      bookingRef: ref,
      userId: (session.user as any).id,
    },
    include: { origin: true, destination: true },
  });

  if (!booking) redirect("/dashboard");

  // Serialize Decimal fields
  const serialized = {
    ...booking,
    totalAmount: booking.totalAmount.toString(),
    ratePerKg: booking.ratePerKg.toString(),
    freightCharge: booking.freightCharge.toString(),
    fuelSurcharge: booking.fuelSurcharge.toString(),
    securitySurcharge: booking.securitySurcharge.toString(),
    handlingFee: booking.handlingFee.toString(),
    chargeableWeight: booking.chargeableWeight.toString(),
    totalGrossWeight: booking.totalGrossWeight.toString(),
    totalVolume: booking.totalVolume.toString(),
    temperatureMin: booking.temperatureMin?.toString() || null,
    temperatureMax: booking.temperatureMax?.toString() || null,
    createdAt: booking.createdAt.toISOString(),
    updatedAt: booking.updatedAt.toISOString(),
    requestedDate: booking.requestedDate?.toISOString() || null,
    origin: booking.origin,
    destination: booking.destination,
  };

  return <ConfirmationClient booking={serialized} />;
}
