"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Package, PlusCircle, List, TrendingUp, CheckCircle2,
  Truck, PackageCheck, Plane, ArrowRight,
} from "lucide-react";

interface Booking {
  id: string;
  bookingRef: string;
  status: string;
  totalAmount: string;
  createdAt: string;
  origin: { code: string; city: string };
  destination: { code: string; city: string };
  serviceType: string;
}

const statusColors: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  confirmed: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  in_transit: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  delivered: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export default function DashboardPage() {
  const { data: session } = useSession();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/bookings")
      .then((r) => r.json())
      .then((data) => {
        setBookings(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    inTransit: bookings.filter((b) => b.status === "in_transit").length,
    delivered: bookings.filter((b) => b.status === "delivered").length,
  };

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome back, {session?.user?.name?.split(" ")[0] || "User"}
        </h1>
        <p className="text-muted-foreground">Here&apos;s an overview of your cargo operations.</p>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link href="/search">
          <Card className="cursor-pointer transition-all hover:shadow-md hover:border-primary/30 h-full">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <PlusCircle className="h-6 w-6" />
              </div>
              <div>
                <div className="font-semibold">New Booking</div>
                <div className="text-sm text-muted-foreground">Search rates & book</div>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/bookings">
          <Card className="cursor-pointer transition-all hover:shadow-md hover:border-primary/30 h-full">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                <List className="h-6 w-6" />
              </div>
              <div>
                <div className="font-semibold">My Bookings</div>
                <div className="text-sm text-muted-foreground">View all shipments</div>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Card className="h-full">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <div className="font-semibold">Quick Quote</div>
              <div className="text-sm text-muted-foreground">Get instant rates</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Bookings", value: stats.total, icon: Package, color: "text-foreground" },
          { label: "Confirmed", value: stats.confirmed, icon: CheckCircle2, color: "text-blue-600" },
          { label: "In Transit", value: stats.inTransit, icon: Truck, color: "text-amber-600" },
          { label: "Delivered", value: stats.delivered, icon: PackageCheck, color: "text-green-600" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">{s.label}</div>
                <s.icon className={`h-4 w-4 ${s.color}`} />
              </div>
              <div className="mt-2 text-3xl font-bold">{loading ? "—" : s.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Bookings */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Recent Bookings</CardTitle>
          <Link href="/bookings">
            <Button variant="ghost" size="sm" className="gap-1">
              View all <ArrowRight className="h-3 w-3" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">Loading...</div>
          ) : bookings.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Plane className="h-12 w-12 mx-auto text-muted-foreground/50" />
              <div className="text-muted-foreground">No bookings yet</div>
              <Link href="/search">
                <Button size="sm">Create your first booking</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {bookings.slice(0, 5).map((b) => (
                <Link
                  key={b.id}
                  href={`/bookings/${b.id}`}
                  className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <Plane className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="font-medium">
                        {b.origin.code} → {b.destination.code}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {b.bookingRef} · {new Date(b.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="font-semibold">${parseFloat(b.totalAmount).toLocaleString()}</div>
                    </div>
                    <Badge variant="outline" className={statusColors[b.status] || ""}>
                      {b.status.replace("_", " ")}
                    </Badge>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
