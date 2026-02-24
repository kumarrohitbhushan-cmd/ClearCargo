"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Plane, Copy, CheckCircle2 } from "lucide-react";
import { useState } from "react";

interface BookingData {
  id: string;
  bookingRef: string;
  awbNumber: string | null;
  status: string;
  paymentStatus: string;
  paymentMethod: string | null;
  totalAmount: string;
  freightCharge: string;
  fuelSurcharge: string;
  securitySurcharge: string;
  handlingFee: string;
  ratePerKg: string;
  chargeableWeight: string;
  totalGrossWeight: string;
  totalPieces: number;
  serviceType: string;
  shipmentType: string;
  commodityDescription: string | null;
  shipperName: string | null;
  shipperEmail: string | null;
  shipperPhone: string | null;
  shipperAddress: string | null;
  consigneeName: string | null;
  consigneeEmail: string | null;
  consigneePhone: string | null;
  consigneeAddress: string | null;
  isDangerousGoods: boolean;
  specialInstructions: string | null;
  origin: { code: string; city: string; country: string; name: string };
  destination: { code: string; city: string; country: string; name: string };
  createdAt: string;
}

const statusColors: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  confirmed: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  in_transit: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  delivered: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

const steps = [
  { label: "Booked", status: "confirmed" },
  { label: "Processing", status: "processing" },
  { label: "Shipped", status: "shipped" },
  { label: "In Transit", status: "in_transit" },
  { label: "Delivered", status: "delivered" },
];

export function BookingDetailClient({ booking }: { booking: BookingData }) {
  const [copied, setCopied] = useState(false);
  const currentStep = Math.max(0, steps.findIndex((s) => s.status === booking.status));

  const copyRef = () => {
    navigator.clipboard.writeText(booking.bookingRef);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <Link href="/bookings" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-1">
            <ArrowLeft className="h-3 w-3" /> Back to Bookings
          </Link>
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">{booking.bookingRef}</h1>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={copyRef}>
              {copied ? <CheckCircle2 className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
            </Button>
            <Badge variant="outline" className={statusColors[booking.status] || ""}>
              {booking.status.replace("_", " ")}
            </Badge>
          </div>
          {booking.awbNumber && (
            <div className="text-sm text-muted-foreground mt-1">AWB: {booking.awbNumber}</div>
          )}
        </div>
        <div className="text-left sm:text-right">
          <div className="text-xl sm:text-2xl font-bold">${parseFloat(booking.totalAmount).toFixed(2)}</div>
          <div className="text-sm text-muted-foreground capitalize">{booking.paymentStatus}</div>
        </div>
      </div>

      {/* Route Card */}
      <Card>
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 sm:gap-6">
              <div>
                <div className="text-2xl sm:text-3xl font-bold">{booking.origin.code}</div>
                <div className="text-sm text-muted-foreground">{booking.origin.city}, {booking.origin.country}</div>
                <div className="text-xs text-muted-foreground">{booking.origin.name}</div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 px-2 sm:px-4">
                <div className="h-px w-8 sm:w-16 bg-border" />
                <Plane className="h-4 sm:h-5 w-4 sm:w-5 text-primary" />
                <div className="h-px w-8 sm:w-16 bg-border" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold">{booking.destination.code}</div>
                <div className="text-sm text-muted-foreground">{booking.destination.city}, {booking.destination.country}</div>
                <div className="text-xs text-muted-foreground">{booking.destination.name}</div>
              </div>
            </div>
            <div className="text-left sm:text-right text-sm text-muted-foreground">
              <div>Booked: {new Date(booking.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tracking */}
      <Card>
        <CardHeader><CardTitle className="text-base">Tracking</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="flex items-center justify-between min-w-[400px]">
            {steps.map((step, i) => (
              <div key={step.label} className="flex flex-1 items-center">
                <div className="flex flex-col items-center">
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    i <= currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}>
                    {i + 1}
                  </div>
                  <span className={`text-xs mt-1 ${i <= currentStep ? "font-medium" : "text-muted-foreground"}`}>{step.label}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-1 ${i < currentStep ? "bg-primary" : "bg-muted"}`} />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Details Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Cargo Details</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Shipment Type</span><span className="capitalize">{booking.shipmentType.replace("_", " ")}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Service</span><span className="capitalize">{booking.serviceType}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Weight</span><span>{parseFloat(booking.chargeableWeight)} kg</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Pieces</span><span>{booking.totalPieces}</span></div>
            {booking.commodityDescription && <div className="flex justify-between"><span className="text-muted-foreground">Commodity</span><span>{booking.commodityDescription}</span></div>}
            {booking.isDangerousGoods && <div className="flex justify-between"><span className="text-muted-foreground">DG</span><Badge variant="destructive" className="text-xs">Yes</Badge></div>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Payment</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Freight</span><span>${parseFloat(booking.freightCharge).toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Fuel</span><span>${parseFloat(booking.fuelSurcharge).toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Security</span><span>${parseFloat(booking.securitySurcharge).toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Handling</span><span>${parseFloat(booking.handlingFee).toFixed(2)}</span></div>
            <Separator />
            <div className="flex justify-between font-semibold"><span>Total</span><span>${parseFloat(booking.totalAmount).toFixed(2)}</span></div>
            {booking.paymentMethod && <div className="flex justify-between"><span className="text-muted-foreground">Method</span><span className="capitalize">{booking.paymentMethod.replace("_", " ")}</span></div>}
          </CardContent>
        </Card>

        {(booking.shipperName || booking.shipperEmail) && (
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Shipper</CardTitle></CardHeader>
            <CardContent className="space-y-1 text-sm">
              {booking.shipperName && <div className="font-medium">{booking.shipperName}</div>}
              {booking.shipperEmail && <div className="text-muted-foreground">{booking.shipperEmail}</div>}
              {booking.shipperPhone && <div className="text-muted-foreground">{booking.shipperPhone}</div>}
              {booking.shipperAddress && <div className="text-muted-foreground">{booking.shipperAddress}</div>}
            </CardContent>
          </Card>
        )}

        {(booking.consigneeName || booking.consigneeEmail) && (
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Consignee</CardTitle></CardHeader>
            <CardContent className="space-y-1 text-sm">
              {booking.consigneeName && <div className="font-medium">{booking.consigneeName}</div>}
              {booking.consigneeEmail && <div className="text-muted-foreground">{booking.consigneeEmail}</div>}
              {booking.consigneePhone && <div className="text-muted-foreground">{booking.consigneePhone}</div>}
              {booking.consigneeAddress && <div className="text-muted-foreground">{booking.consigneeAddress}</div>}
            </CardContent>
          </Card>
        )}
      </div>

      {booking.specialInstructions && (
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Special Instructions</CardTitle></CardHeader>
          <CardContent className="text-sm">{booking.specialInstructions}</CardContent>
        </Card>
      )}

      <div className="flex gap-3 justify-center pb-6">
        <Link href="/bookings"><Button variant="outline">Back to Bookings</Button></Link>
        <Link href="/search"><Button>Book Another</Button></Link>
      </div>
    </div>
  );
}
