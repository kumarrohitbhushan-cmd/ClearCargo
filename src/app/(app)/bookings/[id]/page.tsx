import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { BookingDetailClient } from "./booking-detail-client";

export const dynamic = "force-dynamic";

export default async function BookingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const { id } = await params;

  const booking = await prisma.booking.findFirst({
    where: {
      id,
      userId: (session.user as any).id,
    },
    include: { origin: true, destination: true, payments: true, pieces: true },
  });

  if (!booking) redirect("/bookings");

  const serialize = (obj: any): any => {
    if (obj === null || obj === undefined) return obj;
    if (typeof obj === "bigint") return obj.toString();
    if (obj instanceof Date) return obj.toISOString();
    if (typeof obj === "object" && "toFixed" in obj) return obj.toString(); // Decimal
    if (Array.isArray(obj)) return obj.map(serialize);
    if (typeof obj === "object") {
      return Object.fromEntries(
        Object.entries(obj).map(([k, v]) => [k, serialize(v)])
      );
    }
    return obj;
  };

  return <BookingDetailClient booking={serialize(booking)} />;
}
