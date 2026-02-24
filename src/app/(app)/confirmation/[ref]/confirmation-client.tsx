"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  CheckCircle2,
  Plane,
  Package,
  ArrowRight,
  Home,
  Copy,
  Shield,
  Zap,
  Bell,
  Truck,
  Sparkles,
  Star,
  Gift,
  ArrowUpRight,
  Clock,
  FileText,
  Camera,
} from "lucide-react";
import { useState } from "react";

interface BookingData {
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
  chargeableWeight: string;
  totalPieces: number;
  serviceType: string;
  shipmentType: string;
  commodityDescription: string | null;
  carrier?: string;
  origin: { code: string; city: string; country: string };
  destination: { code: string; city: string; country: string };
  createdAt: string;
}

const steps = [
  { label: "Booked", status: "confirmed" },
  { label: "Processing", status: "processing" },
  { label: "Shipped", status: "shipped" },
  { label: "In Transit", status: "in_transit" },
  { label: "Delivered", status: "delivered" },
];

// Post-booking upsell offers
const postBookingUpsells = [
  {
    id: "upgrade_express",
    title: "Upgrade to Express",
    description: "Save 12 hours on transit — guaranteed priority loading",
    icon: Zap,
    price: "+$220",
    cta: "Upgrade Now",
    highlight: true,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
    borderColor: "border-blue-200 dark:border-blue-800",
  },
  {
    id: "add_insurance",
    title: "Cargo Insurance",
    description: "Protect your shipment against loss & damage — full value coverage",
    icon: Shield,
    price: "From $75",
    cta: "Add Insurance",
    highlight: false,
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-50 dark:bg-green-950/30",
    borderColor: "border-green-200 dark:border-green-800",
  },
  {
    id: "sms_alerts",
    title: "SMS Milestone Alerts",
    description: "Real-time SMS updates at every stage of your shipment",
    icon: Bell,
    price: "$15",
    cta: "Add Alerts",
    highlight: false,
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-50 dark:bg-purple-950/30",
    borderColor: "border-purple-200 dark:border-purple-800",
  },
  {
    id: "photo_proof",
    title: "Photo Proof of Delivery",
    description: "Receive photographic confirmation when cargo is delivered",
    icon: Camera,
    price: "$25",
    cta: "Add POD",
    highlight: false,
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
    borderColor: "border-amber-200 dark:border-amber-800",
  },
];

// Complementary service suggestions
const complementaryServices = [
  {
    title: "Return Shipment",
    description: "Pre-book the return leg at a discounted rate",
    icon: ArrowUpRight,
    discount: "15% OFF",
  },
  {
    title: "Recurring Schedule",
    description: "Set up weekly/monthly recurring bookings for this route",
    icon: Clock,
    discount: "Save 10%",
  },
  {
    title: "Custom Documentation",
    description: "Let us handle customs paperwork for your next shipment",
    icon: FileText,
    discount: "From $40",
  },
];

export function ConfirmationClient({ booking }: { booking: BookingData }) {
  const [copied, setCopied] = useState(false);
  const [addedUpsells, setAddedUpsells] = useState<Set<string>>(new Set());
  const currentStep = Math.max(0, steps.findIndex((s) => s.status === booking.status));

  const copyRef = () => {
    navigator.clipboard.writeText(booking.bookingRef);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddUpsell = (id: string) => {
    setAddedUpsells((prev) => new Set(prev).add(id));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Success Banner */}
      <Card className="border-green-200 dark:border-green-900 bg-green-50 dark:bg-green-950/30">
        <CardContent className="p-6 text-center space-y-3">
          <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto" />
          <h1 className="text-2xl font-bold">Booking Confirmed!</h1>
          <p className="text-muted-foreground">Your cargo booking has been successfully placed.</p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="font-mono text-lg font-bold bg-background rounded px-3 py-1 border">
              {booking.bookingRef}
            </span>
            <Button variant="ghost" size="icon" onClick={copyRef}>
              {copied ? <CheckCircle2 className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>
          {booking.awbNumber && (
            <div className="text-sm text-muted-foreground">AWB: {booking.awbNumber}</div>
          )}
        </CardContent>
      </Card>

      {/* Route */}
      <Card>
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{booking.origin.code}</div>
                <div className="text-xs text-muted-foreground">{booking.origin.city}</div>
              </div>
              <div className="flex items-center gap-2 px-4">
                <div className="h-px w-12 bg-border" />
                <Plane className="h-4 w-4 text-primary" />
                <div className="h-px w-12 bg-border" />
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{booking.destination.code}</div>
                <div className="text-xs text-muted-foreground">{booking.destination.city}</div>
              </div>
            </div>
            <div className="text-right">
              <Badge variant="outline" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                {booking.status.replace("_", " ")}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Details Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Cargo Details</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Type</span><span className="capitalize">{booking.shipmentType.replace("_", " ")}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Service</span><span className="capitalize">{booking.serviceType}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Weight</span><span>{booking.chargeableWeight} kg</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Pieces</span><span>{booking.totalPieces}</span></div>
            {booking.commodityDescription && (
              <div className="flex justify-between"><span className="text-muted-foreground">Commodity</span><span>{booking.commodityDescription}</span></div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Payment Summary</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Freight</span><span>${parseFloat(booking.freightCharge).toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Fuel Surcharge</span><span>${parseFloat(booking.fuelSurcharge).toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Security</span><span>${parseFloat(booking.securitySurcharge).toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Handling</span><span>${parseFloat(booking.handlingFee).toFixed(2)}</span></div>
            <Separator />
            <div className="flex justify-between font-semibold text-base"><span>Total</span><span>${parseFloat(booking.totalAmount).toFixed(2)}</span></div>
            {booking.paymentMethod && (
              <div className="flex justify-between"><span className="text-muted-foreground">Method</span><span className="capitalize">{booking.paymentMethod.replace("_", " ")}</span></div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tracking Timeline */}
      <Card>
        <CardHeader><CardTitle className="text-base">Tracking</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="flex items-center justify-between min-w-[400px]">
            {steps.map((step, i) => (
              <div key={step.label} className="flex flex-1 items-center">
                <div className="flex flex-col items-center">
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    i <= currentStep
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}>
                    {i + 1}
                  </div>
                  <span className={`text-xs mt-1 ${i <= currentStep ? "font-medium" : "text-muted-foreground"}`}>
                    {step.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-1 ${i < currentStep ? "bg-primary" : "bg-muted"}`} />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ============ POST-BOOKING UPSELLS ============ */}
      <Card className="border-primary/20">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Enhance Your Shipment</CardTitle>
          </div>
          <p className="text-sm text-muted-foreground">Add these services before your shipment is processed</p>
        </CardHeader>
        <CardContent className="space-y-3">
          {postBookingUpsells.map((upsell) => {
            const isAdded = addedUpsells.has(upsell.id);
            return (
              <div
                key={upsell.id}
                className={`flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 rounded-lg border p-3 sm:p-4 transition-all ${
                  upsell.highlight && !isAdded
                    ? `${upsell.borderColor} ${upsell.bgColor}`
                    : isAdded
                    ? "border-green-300 bg-green-50 dark:border-green-800 dark:bg-green-950/30"
                    : "hover:bg-muted/50"
                }`}
              >
                <div className={`rounded-lg p-2 ${isAdded ? "bg-green-100 dark:bg-green-900" : upsell.bgColor}`}>
                  {isAdded ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                  ) : (
                    <upsell.icon className={`h-5 w-5 ${upsell.color}`} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{upsell.title}</span>
                    {upsell.highlight && !isAdded && (
                      <Badge className="text-[10px] px-1.5 py-0 bg-blue-600 text-white">Popular</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{upsell.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-semibold">{upsell.price}</div>
                </div>
                {isAdded ? (
                  <Badge variant="outline" className="text-green-700 dark:text-green-400 border-green-300 dark:border-green-700 shrink-0">
                    Added
                  </Badge>
                ) : (
                  <Button
                    size="sm"
                    variant={upsell.highlight ? "default" : "outline"}
                    onClick={() => handleAddUpsell(upsell.id)}
                    className="shrink-0"
                  >
                    {upsell.cta}
                  </Button>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* ============ COMPLEMENTARY SERVICES ============ */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-base">You Might Also Need</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-3">
            {complementaryServices.map((svc) => (
              <div
                key={svc.title}
                className="rounded-lg border p-4 hover:bg-muted/50 transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-2">
                  <svc.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <Badge variant="secondary" className="text-[10px]">{svc.discount}</Badge>
                </div>
                <h4 className="text-sm font-medium">{svc.title}</h4>
                <p className="text-xs text-muted-foreground mt-1">{svc.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Loyalty/Credit Banner */}
      <div className="rounded-lg border bg-gradient-to-r from-primary/5 to-primary/10 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
        <div className="rounded-full bg-primary/10 p-2">
          <Star className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium">Earn Loyalty Points</p>
          <p className="text-xs text-muted-foreground">
            You earned <span className="font-semibold text-primary">{Math.floor(parseFloat(booking.totalAmount))}</span> points from this booking.
            Redeem points for discounts on future shipments.
          </p>
        </div>
        <Link href="/search">
          <Button variant="outline" size="sm">View Rewards</Button>
        </Link>
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-center">
        <Link href="/dashboard">
          <Button variant="outline" className="gap-2">
            <Home className="h-4 w-4" /> Dashboard
          </Button>
        </Link>
        <Link href="/search">
          <Button className="gap-2">
            <Package className="h-4 w-4" /> Book Another
          </Button>
        </Link>
      </div>
    </div>
  );
}
