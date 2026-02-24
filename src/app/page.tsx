import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Plane, Zap, Package, Globe, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col">
        {/* Hero */}
        <section className="flex-1 flex items-center">
          <div className="container mx-auto px-4 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                Now accepting bookings worldwide
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                Book Air Cargo<br />
                <span className="text-muted-foreground">in Minutes</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-md">
                The modern self-service platform for GSAs and freight forwarders.
                Get instant quotes, book shipments, and track cargo.
              </p>
              <div className="flex gap-3">
                <Link href="/register">
                  <Button size="lg" className="gap-2">
                    Start Booking <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" size="lg">Sign In</Button>
                </Link>
              </div>
              {/* Stats row */}
              <div className="flex gap-6 sm:gap-8 pt-4">
                {[
                  ["50+", "Airlines"],
                  ["200+", "Destinations"],
                  ["<2min", "Quote Time"],
                ].map(([value, label]) => (
                  <div key={label} className="text-center">
                    <div className="text-2xl font-bold">{value}</div>
                    <div className="text-xs text-muted-foreground">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side — feature cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Zap,
                  title: "Instant Quotes",
                  desc: "Compare rates from multiple carriers in seconds",
                },
                {
                  icon: Package,
                  title: "Easy Booking",
                  desc: "Book any cargo type with a few clicks",
                },
                {
                  icon: Globe,
                  title: "Live Tracking",
                  desc: "Real-time status updates from pickup to delivery",
                },
                {
                  icon: Plane,
                  title: "Multi-Carrier",
                  desc: "Access 50+ airlines on a single platform",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="group rounded-xl border bg-card p-5 transition-all hover:shadow-md hover:border-primary/30"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-4">
        <div className="container mx-auto px-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>&copy; 2026 ClearCargo. All rights reserved.</span>
          <span>Powered by Next.js</span>
        </div>
      </footer>
    </div>
  );
}
