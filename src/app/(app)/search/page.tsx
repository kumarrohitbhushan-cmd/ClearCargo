"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Search, ArrowRight, MapPin, Loader2, CalendarIcon } from "lucide-react";

interface Airport {
  id: string;
  code: string;
  name: string;
  city: string;
  country: string;
}

function AirportSearch({
  label,
  value,
  onSelect,
}: {
  label: string;
  value: Airport | null;
  onSelect: (a: Airport) => void;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Airport[]>([]);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(() => {
      fetch(`/api/airports?q=${encodeURIComponent(query)}`)
        .then((r) => r.json())
        .then(setResults);
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <Label className="mb-1.5 block text-sm">{label}</Label>
      {value ? (
        <div
          className="flex items-center gap-2 rounded-lg border p-3 cursor-pointer hover:bg-muted/50"
          onClick={() => {
            onSelect(null!);
            setQuery("");
            setOpen(true);
          }}
        >
          <MapPin className="h-4 w-4 text-primary" />
          <div>
            <span className="font-bold">{value.code}</span>
            <span className="text-sm text-muted-foreground ml-2">{value.city}, {value.country}</span>
          </div>
        </div>
      ) : (
        <Input
          placeholder={`Search by city or airport code...`}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => query.length >= 2 && setOpen(true)}
        />
      )}
      {open && results.length > 0 && (
        <div className="absolute z-50 mt-1 w-full rounded-lg border bg-popover shadow-lg max-h-60 overflow-auto">
          {results.map((a) => (
            <button
              key={a.id}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-muted transition-colors"
              onClick={() => {
                onSelect(a);
                setQuery("");
                setOpen(false);
              }}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 text-primary text-xs font-bold">
                {a.code}
              </div>
              <div>
                <div className="text-sm font-medium">{a.name}</div>
                <div className="text-xs text-muted-foreground">{a.city}, {a.country}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  const router = useRouter();
  const [origin, setOrigin] = useState<Airport | null>(null);
  const [destination, setDestination] = useState<Airport | null>(null);
  const [weight, setWeight] = useState("500");
  const [pieces, setPieces] = useState("1");
  const [date, setDate] = useState<Date | undefined>(new Date());

  const canSearch = origin && destination && origin.id !== destination.id && date;

  const handleSearch = () => {
    if (!canSearch) return;
    const dateStr = date!.toISOString().split("T")[0];
    const params = new URLSearchParams({
      origin: origin!.code,
      destination: destination!.code,
      weight,
      pieces,
      date: dateStr,
      originId: origin!.id,
      destinationId: destination!.id,
      originCity: origin!.city,
      originCountry: origin!.country,
      destCity: destination!.city,
      destCountry: destination!.country,
    });
    router.push(`/results?${params.toString()}`);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Search Rates</h1>
        <p className="text-muted-foreground">Find the best rates for your air cargo shipment.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Search className="h-5 w-5" /> Route & Cargo Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <AirportSearch label="Origin" value={origin} onSelect={setOrigin} />
            <AirportSearch label="Destination" value={destination} onSelect={setDestination} />
          </div>

          <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Shipment Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date
                      ? date.toLocaleDateString("en-US", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-1.5">
              <Label>Weight (kg)</Label>
              <Input
                type="number"
                min="1"
                placeholder="500"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Pieces</Label>
              <Input
                type="number"
                min="1"
                placeholder="1"
                value={pieces}
                onChange={(e) => setPieces(e.target.value)}
              />
            </div>
          </div>

          <Button
            size="lg"
            className="w-full gap-2"
            disabled={!canSearch}
            onClick={handleSearch}
          >
            Search Rates <ArrowRight className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
