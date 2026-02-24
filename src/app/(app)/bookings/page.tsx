"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plane, Search, Loader2, Package } from "lucide-react";

interface Booking {
  id: string;
  bookingRef: string;
  status: string;
  totalAmount: string;
  createdAt: string;
  serviceType: string;
  shipmentType: string;
  totalPieces: number;
  chargeableWeight: string;
  origin: { code: string; city: string };
  destination: { code: string; city: string };
}

const statusColors: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  confirmed: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  in_transit: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  delivered: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

const filters = ["all", "confirmed", "in_transit", "delivered", "cancelled"];

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/bookings")
      .then((r) => r.json())
      .then((data) => {
        setBookings(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = bookings.filter((b) => {
    if (filter !== "all" && b.status !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        b.bookingRef.toLowerCase().includes(q) ||
        b.origin.code.toLowerCase().includes(q) ||
        b.destination.code.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">My Bookings</h1>
          <p className="text-muted-foreground">{bookings.length} total bookings</p>
        </div>
        <Link href="/search">
          <Button className="gap-2">
            <Package className="h-4 w-4" /> New Booking
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex gap-1 flex-wrap">
          {filters.map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(f)}
              className="capitalize"
            >
              {f.replace("_", " ")}
            </Button>
          ))}
        </div>
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search ref or airport..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Bookings List */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : filtered.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center space-y-3">
            <Plane className="h-12 w-12 mx-auto text-muted-foreground/50" />
            <div className="text-lg font-medium">No bookings found</div>
            <div className="text-sm text-muted-foreground">
              {search || filter !== "all" ? "Try adjusting your filters." : "Create your first booking to get started."}
            </div>
            <Link href="/search">
              <Button size="sm">Create Booking</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((b) => (
            <Link key={b.id} href={`/bookings/${b.id}`}>
              <Card className="transition-all hover:shadow-md hover:border-primary/20 cursor-pointer mb-3">
                <CardContent className="p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                        <Plane className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="font-semibold">
                          {b.origin.code} → {b.destination.code}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {b.bookingRef} &middot; {parseFloat(b.chargeableWeight)}kg &middot; {b.totalPieces} pcs
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(b.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4 ml-0 sm:ml-0">
                      <div className="text-right sm:text-right">
                        <div className="text-base sm:text-lg font-bold">
                          ${parseFloat(b.totalAmount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </div>
                        <div className="text-xs text-muted-foreground capitalize">{b.serviceType}</div>
                      </div>
                      <Badge variant="outline" className={statusColors[b.status] || ""}>
                        {b.status.replace("_", " ")}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
