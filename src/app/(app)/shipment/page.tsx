"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  ArrowLeft,
  Plane,
  Loader2,
  CreditCard,
  Building2,
  Wallet,
  QrCode,
  Shield,
  Thermometer,
  FileText,
  Bell,
  Truck,
  Package,
  Camera,
  Clock,
  Zap,
  CheckCircle2,
  Star,
  Lock,
  Sparkles,
} from "lucide-react";

// Ancillary add-on services with revenue opportunity
const ancillaryServices = [
  {
    id: "cargo_insurance",
    name: "Cargo Insurance",
    description: "Full value coverage against loss, damage & delay",
    icon: Shield,
    priceType: "percent" as const,
    priceValue: 1.5, // 1.5% of declared value
    priceLabel: "1.5% of declared value",
    recommended: true,
    category: "protection",
  },
  {
    id: "temperature_monitoring",
    name: "Temperature Monitoring",
    description: "Real-time IoT temperature & humidity tracking",
    icon: Thermometer,
    priceType: "fixed" as const,
    priceValue: 85,
    priceLabel: "$85.00",
    recommended: false,
    category: "monitoring",
  },
  {
    id: "live_gps_tracking",
    name: "Live GPS Tracking",
    description: "Real-time GPS location updates via SMS & email",
    icon: Camera,
    priceType: "fixed" as const,
    priceValue: 45,
    priceLabel: "$45.00",
    recommended: true,
    category: "monitoring",
  },
  {
    id: "priority_customs",
    name: "Priority Customs Clearance",
    description: "Expedited customs processing at destination",
    icon: Zap,
    priceType: "fixed" as const,
    priceValue: 150,
    priceLabel: "$150.00",
    recommended: false,
    category: "handling",
  },
  {
    id: "origin_pickup",
    name: "Origin Pickup Service",
    description: "Door-to-airport collection from shipper",
    icon: Truck,
    priceType: "fixed" as const,
    priceValue: 120,
    priceLabel: "$120.00",
    recommended: false,
    category: "logistics",
  },
  {
    id: "destination_delivery",
    name: "Destination Delivery",
    description: "Airport-to-door delivery to consignee",
    icon: Truck,
    priceType: "fixed" as const,
    priceValue: 135,
    priceLabel: "$135.00",
    recommended: false,
    category: "logistics",
  },
  {
    id: "fumigation_certificate",
    name: "Fumigation Certificate",
    description: "Pest-free certification for perishables",
    icon: FileText,
    priceType: "fixed" as const,
    priceValue: 60,
    priceLabel: "$60.00",
    recommended: false,
    category: "documentation",
  },
  {
    id: "certificate_of_origin",
    name: "Certificate of Origin",
    description: "Official origin documentation for customs",
    icon: FileText,
    priceType: "fixed" as const,
    priceValue: 40,
    priceLabel: "$40.00",
    recommended: false,
    category: "documentation",
  },
  {
    id: "sms_notifications",
    name: "SMS Milestone Alerts",
    description: "SMS updates at every shipment milestone",
    icon: Bell,
    priceType: "fixed" as const,
    priceValue: 15,
    priceLabel: "$15.00",
    recommended: true,
    category: "notifications",
  },
  {
    id: "photo_proof",
    name: "Photo Proof of Delivery",
    description: "Photographic evidence of delivery confirmation",
    icon: Camera,
    priceType: "fixed" as const,
    priceValue: 25,
    priceLabel: "$25.00",
    recommended: false,
    category: "monitoring",
  },
  {
    id: "special_packaging",
    name: "Premium Packaging",
    description: "Heavy-duty crating & protective packaging",
    icon: Package,
    priceType: "perkg" as const,
    priceValue: 0.35,
    priceLabel: "$0.35/kg",
    recommended: false,
    category: "handling",
  },
  {
    id: "carbon_offset",
    name: "Carbon Offset",
    description: "Offset the carbon footprint of your shipment",
    icon: Sparkles,
    priceType: "perkg" as const,
    priceValue: 0.08,
    priceLabel: "$0.08/kg",
    recommended: true,
    category: "sustainability",
  },
];

function ShipmentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("credit_card");
  const [agreed, setAgreed] = useState(false);

  // Ancillary selections
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(
    new Set(ancillaryServices.filter((s) => s.recommended).map((s) => s.id))
  );
  const [declaredValue, setDeclaredValue] = useState("5000");

  const carrier = searchParams.get("carrier") || "";
  const flightNumber = searchParams.get("flightNumber") || "";
  const aircraftType = searchParams.get("aircraftType") || "";
  const departureTime = searchParams.get("departureTime") || "";
  const arrivalTime = searchParams.get("arrivalTime") || "";
  const serviceType = searchParams.get("serviceType") || "standard";
  const serviceLabel = searchParams.get("serviceLabel") || serviceType;
  const ratePerKg = parseFloat(searchParams.get("ratePerKg") || "0");
  const fuelSurcharge = parseFloat(searchParams.get("fuelSurcharge") || "0");
  const securitySurcharge = parseFloat(searchParams.get("securitySurcharge") || "0");
  const handlingFee = parseFloat(searchParams.get("handlingFee") || "0");
  const transitHours = searchParams.get("transitHours") || "48";
  const originId = searchParams.get("originId") || "";
  const destinationId = searchParams.get("destinationId") || "";
  const originCode = searchParams.get("originCode") || "";
  const destCode = searchParams.get("destCode") || "";
  const originCity = searchParams.get("originCity") || "";
  const destCity = searchParams.get("destCity") || "";
  const originCountry = searchParams.get("originCountry") || "";
  const destCountry = searchParams.get("destCountry") || "";
  const weight = parseFloat(searchParams.get("weight") || "500");
  const pieces = parseInt(searchParams.get("pieces") || "1");
  const dateParam = searchParams.get("date") || "";

  const freight = ratePerKg * weight;
  const baseTotal = freight + fuelSurcharge + securitySurcharge + handlingFee;

  // Calculate add-on costs
  const addonTotal = ancillaryServices
    .filter((s) => selectedAddons.has(s.id))
    .reduce((sum, s) => {
      if (s.priceType === "fixed") return sum + s.priceValue;
      if (s.priceType === "perkg") return sum + s.priceValue * weight;
      if (s.priceType === "percent") return sum + (parseFloat(declaredValue) || 0) * (s.priceValue / 100);
      return sum;
    }, 0);

  const grandTotal = baseTotal + addonTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const [form, setForm] = useState({
    shipmentType: "general",
    commodityDescription: "",
    shipperName: "",
    shipperEmail: "",
    shipperPhone: "",
    shipperAddress: "",
    consigneeName: "",
    consigneeEmail: "",
    consigneePhone: "",
    consigneeAddress: "",
    isDangerousGoods: false,
    dgClass: "",
    unNumber: "",
    specialInstructions: "",
  });

  const update = (field: string, value: any) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    if (!agreed) return;
    setLoading(true);

    const addonsSelected = ancillaryServices
      .filter((s) => selectedAddons.has(s.id))
      .map((s) => s.id);

    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        originId,
        destinationId,
        shipmentType: form.shipmentType,
        serviceType,
        commodityDescription: form.commodityDescription,
        shipperName: form.shipperName,
        shipperEmail: form.shipperEmail,
        shipperPhone: form.shipperPhone,
        shipperAddress: form.shipperAddress,
        consigneeName: form.consigneeName,
        consigneeEmail: form.consigneeEmail,
        consigneePhone: form.consigneePhone,
        consigneeAddress: form.consigneeAddress,
        totalPieces: pieces,
        totalGrossWeight: weight,
        chargeableWeight: weight,
        ratePerKg,
        freightCharge: freight,
        fuelSurcharge,
        securitySurcharge,
        handlingFee,
        totalAmount: grandTotal,
        isDangerousGoods: form.isDangerousGoods,
        dgClass: form.dgClass || null,
        unNumber: form.unNumber || null,
        specialInstructions: form.specialInstructions || null,
        paymentMethod,
        requestedDate: dateParam
          ? new Date(dateParam + "T00:00:00Z").toISOString()
          : new Date().toISOString(),
        addons: addonsSelected,
        declaredValue: parseFloat(declaredValue) || 0,
      }),
    });

    if (res.ok) {
      const booking = await res.json();
      router.push(`/confirmation/${booking.bookingRef}`);
    } else {
      setLoading(false);
      alert("Booking failed. Please try again.");
    }
  };

  const paymentMethods = [
    { id: "credit_card", label: "Credit Card", icon: CreditCard },
    { id: "bank_transfer", label: "Bank Transfer", icon: Building2 },
    { id: "credit_balance", label: "Company Credit", icon: Wallet },
    { id: "qr_code", label: "QR Code", icon: QrCode },
  ];

  const addonCategories = [
    { key: "protection", label: "Protection & Insurance" },
    { key: "monitoring", label: "Tracking & Monitoring" },
    { key: "handling", label: "Handling & Customs" },
    { key: "logistics", label: "Pickup & Delivery" },
    { key: "documentation", label: "Documentation" },
    { key: "notifications", label: "Notifications" },
    { key: "sustainability", label: "Sustainability" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <button onClick={() => router.back()} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-1">
          <ArrowLeft className="h-3 w-3" /> Back to results
        </button>
        <h1 className="text-2xl font-bold tracking-tight">Complete Your Booking</h1>
        <p className="text-muted-foreground">
          {originCode} → {destCode} &middot; {carrier} {flightNumber && `(${flightNumber})`} &middot;{" "}
          <Badge variant="secondary" className="text-xs capitalize">{serviceLabel}</Badge>
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column: forms */}
        <div className="lg:col-span-2 space-y-6">
          {/* Flight & Route summary */}
          <Card>
            <CardContent className="p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold">{originCode}</div>
                    <div className="text-xs text-muted-foreground">{originCity}</div>
                    {departureTime && <div className="text-sm font-medium mt-1">{departureTime}</div>}
                  </div>
                  <div className="flex flex-col items-center gap-0.5 px-2 sm:px-4">
                    <div className="flex items-center gap-2">
                      <div className="h-px w-8 sm:w-12 bg-border" />
                      <Plane className="h-4 w-4 text-primary" />
                      <div className="h-px w-8 sm:w-12 bg-border" />
                    </div>
                    <span className="text-xs text-muted-foreground">{transitHours}h</span>
                  </div>
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold">{destCode}</div>
                    <div className="text-xs text-muted-foreground">{destCity}</div>
                    {arrivalTime && <div className="text-sm font-medium mt-1">{arrivalTime}</div>}
                  </div>
                </div>
                <div className="text-left sm:text-right space-y-1">
                  <div className="font-medium">{carrier}</div>
                  {flightNumber && <div className="text-sm text-muted-foreground">Flight {flightNumber}</div>}
                  {aircraftType && <div className="text-xs text-muted-foreground">{aircraftType}</div>}
                  {dateParam && (
                    <div className="text-xs text-muted-foreground">
                      {new Date(dateParam + "T00:00:00").toLocaleDateString("en-US", {
                        weekday: "short", month: "short", day: "numeric",
                      })}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shipment Type */}
          <Card>
            <CardHeader><CardTitle className="text-base">Shipment Details</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Shipment Type</Label>
                  <Select value={form.shipmentType} onValueChange={(v) => update("shipmentType", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Cargo</SelectItem>
                      <SelectItem value="perishable">Perishable</SelectItem>
                      <SelectItem value="dangerous_goods">Dangerous Goods</SelectItem>
                      <SelectItem value="live_animals">Live Animals</SelectItem>
                      <SelectItem value="valuable">Valuable Cargo</SelectItem>
                      <SelectItem value="pharma">Pharmaceuticals</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Commodity</Label>
                  <Input placeholder="e.g., Electronics, Textiles" value={form.commodityDescription} onChange={(e) => update("commodityDescription", e.target.value)} />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Declared Cargo Value (USD)</Label>
                <Input
                  type="number"
                  placeholder="e.g., 5000"
                  value={declaredValue}
                  onChange={(e) => setDeclaredValue(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">Used to calculate insurance premium if selected below</p>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox checked={form.isDangerousGoods} onCheckedChange={(v) => update("isDangerousGoods", v)} id="dg" />
                <Label htmlFor="dg" className="text-sm">Contains Dangerous Goods</Label>
              </div>
              {form.isDangerousGoods && (
                <div className="grid gap-4 sm:grid-cols-2 pl-6">
                  <div className="space-y-1.5">
                    <Label>DG Class</Label>
                    <Input placeholder="e.g., 3" value={form.dgClass} onChange={(e) => update("dgClass", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>UN Number</Label>
                    <Input placeholder="e.g., UN1234" value={form.unNumber} onChange={(e) => update("unNumber", e.target.value)} />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* ============ ANCILLARY ADD-ONS ============ */}
          <Card className="border-primary/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Add-On Services
                </CardTitle>
                <Badge variant="secondary" className="text-xs">
                  {selectedAddons.size} selected
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">Enhance your shipment with value-added services</p>
            </CardHeader>
            <CardContent className="space-y-6">
              {addonCategories.map((cat) => {
                const services = ancillaryServices.filter((s) => s.category === cat.key);
                if (services.length === 0) return null;
                return (
                  <div key={cat.key} className="space-y-3">
                    <h4 className="text-sm font-medium text-muted-foreground">{cat.label}</h4>
                    <div className="space-y-2">
                      {services.map((svc) => {
                        const isSelected = selectedAddons.has(svc.id);
                        let cost = 0;
                        if (svc.priceType === "fixed") cost = svc.priceValue;
                        else if (svc.priceType === "perkg") cost = svc.priceValue * weight;
                        else if (svc.priceType === "percent") cost = (parseFloat(declaredValue) || 0) * (svc.priceValue / 100);
                        return (
                          <div
                            key={svc.id}
                            className={`flex items-center gap-4 rounded-lg border p-3 transition-all cursor-pointer ${
                              isSelected
                                ? "border-primary/50 bg-primary/5"
                                : "hover:bg-muted/50"
                            }`}
                            onClick={() => toggleAddon(svc.id)}
                          >
                            <div className={`rounded-lg p-2 ${isSelected ? "bg-primary/10" : "bg-muted"}`}>
                              <svc.icon className={`h-4 w-4 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">{svc.name}</span>
                                {svc.recommended && (
                                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                                    Recommended
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground">{svc.description}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <div className="text-sm font-medium">${cost.toFixed(2)}</div>
                              <div className="text-[10px] text-muted-foreground">{svc.priceLabel}</div>
                            </div>
                            <Switch
                              checked={isSelected}
                              onCheckedChange={() => toggleAddon(svc.id)}
                              onClick={(e) => e.stopPropagation()}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Shipper & Consignee */}
          <Card>
            <CardHeader><CardTitle className="text-base">Shipper & Consignee</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="text-sm font-medium text-muted-foreground">Shipper (Sender)</div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5"><Label>Name</Label><Input value={form.shipperName} onChange={(e) => update("shipperName", e.target.value)} required /></div>
                  <div className="space-y-1.5"><Label>Email</Label><Input type="email" value={form.shipperEmail} onChange={(e) => update("shipperEmail", e.target.value)} /></div>
                  <div className="space-y-1.5"><Label>Phone</Label><Input value={form.shipperPhone} onChange={(e) => update("shipperPhone", e.target.value)} /></div>
                  <div className="space-y-1.5"><Label>Address</Label><Input value={form.shipperAddress} onChange={(e) => update("shipperAddress", e.target.value)} /></div>
                </div>
              </div>
              <Separator />
              <div className="space-y-4">
                <div className="text-sm font-medium text-muted-foreground">Consignee (Receiver)</div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5"><Label>Name</Label><Input value={form.consigneeName} onChange={(e) => update("consigneeName", e.target.value)} required /></div>
                  <div className="space-y-1.5"><Label>Email</Label><Input type="email" value={form.consigneeEmail} onChange={(e) => update("consigneeEmail", e.target.value)} /></div>
                  <div className="space-y-1.5"><Label>Phone</Label><Input value={form.consigneePhone} onChange={(e) => update("consigneePhone", e.target.value)} /></div>
                  <div className="space-y-1.5"><Label>Address</Label><Input value={form.consigneeAddress} onChange={(e) => update("consigneeAddress", e.target.value)} /></div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Special Instructions */}
          <Card>
            <CardHeader><CardTitle className="text-base">Special Instructions</CardTitle></CardHeader>
            <CardContent>
              <Textarea placeholder="Any special handling requirements..." value={form.specialInstructions} onChange={(e) => update("specialInstructions", e.target.value)} rows={3} />
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card>
            <CardHeader><CardTitle className="text-base">Payment Method</CardTitle></CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {paymentMethods.map((pm) => (
                  <button
                    key={pm.id}
                    className={`flex items-center gap-3 rounded-lg border p-4 text-left transition-all ${
                      paymentMethod === pm.id ? "border-primary bg-primary/5 ring-1 ring-primary" : "hover:bg-muted/50"
                    }`}
                    onClick={() => setPaymentMethod(pm.id)}
                  >
                    <pm.icon className={`h-5 w-5 ${paymentMethod === pm.id ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="text-sm font-medium">{pm.label}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right sidebar: price summary + upsells */}
        <div className="lg:col-span-1">
          <div className="sticky top-20 space-y-4">
            {/* Price Summary */}
            <Card>
              <CardHeader><CardTitle className="text-base">Price Summary</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Base Charges</div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Freight ({weight}kg × ${ratePerKg}/kg)</span>
                  <span>${freight.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Fuel Surcharge</span>
                  <span>${fuelSurcharge.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Security Surcharge</span>
                  <span>${securitySurcharge.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Handling Fee</span>
                  <span>${handlingFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-medium">
                  <span>Subtotal</span>
                  <span>${baseTotal.toFixed(2)}</span>
                </div>

                {selectedAddons.size > 0 && (
                  <>
                    <Separator />
                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Add-On Services</div>
                    {ancillaryServices
                      .filter((s) => selectedAddons.has(s.id))
                      .map((svc) => {
                        let cost = 0;
                        if (svc.priceType === "fixed") cost = svc.priceValue;
                        else if (svc.priceType === "perkg") cost = svc.priceValue * weight;
                        else if (svc.priceType === "percent") cost = (parseFloat(declaredValue) || 0) * (svc.priceValue / 100);
                        return (
                          <div key={svc.id} className="flex justify-between text-sm">
                            <span className="text-muted-foreground truncate mr-2">{svc.name}</span>
                            <span className="shrink-0">${cost.toFixed(2)}</span>
                          </div>
                        );
                      })}
                    <div className="flex justify-between text-sm font-medium text-primary">
                      <span>Add-Ons Total</span>
                      <span>${addonTotal.toFixed(2)}</span>
                    </div>
                  </>
                )}

                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
                {selectedAddons.size > 0 && (
                  <p className="text-[10px] text-muted-foreground text-center">
                    You save time & hassle with {selectedAddons.size} add-on{selectedAddons.size > 1 ? "s" : ""}
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Secure checkout badge */}
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3 w-3" />
              <span>Secure & encrypted checkout</span>
            </div>

            <div className="flex items-start gap-2">
              <Checkbox checked={agreed} onCheckedChange={(v) => setAgreed(v as boolean)} id="terms" />
              <Label htmlFor="terms" className="text-xs text-muted-foreground leading-relaxed">
                I agree to the terms and conditions and confirm that all shipment details are correct.
              </Label>
            </div>

            <Button
              size="lg"
              className="w-full"
              disabled={!agreed || loading}
              onClick={handleSubmit}
            >
              {loading ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</>
              ) : (
                `Pay $${grandTotal.toFixed(2)}`
              )}
            </Button>

            {/* Urgency nudge */}
            <div className="rounded-lg border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800 p-3 text-center">
              <p className="text-xs font-medium text-amber-700 dark:text-amber-400 flex items-center justify-center gap-1">
                <Clock className="h-3 w-3" /> Space is limited — book now to lock in this rate
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShipmentPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>}>
      <ShipmentContent />
    </Suspense>
  );
}
