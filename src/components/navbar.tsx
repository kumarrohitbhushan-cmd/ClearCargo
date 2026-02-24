"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plane, Menu, X, User, LogOut, LayoutDashboard, Package } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link href={session ? "/dashboard" : "/"} className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Plane className="h-4 w-4" />
          </div>
          <span className="text-lg font-bold tracking-tight">ClearCargo</span>
        </Link>

        {session ? (
          <>
            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">Dashboard</Button>
              </Link>
              <Link href="/search">
                <Button variant="ghost" size="sm">Book Cargo</Button>
              </Link>
              <Link href="/bookings">
                <Button variant="ghost" size="sm">My Bookings</Button>
              </Link>
            </nav>
            <div className="hidden md:flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <User className="h-4 w-4" />
                    <span className="max-w-[120px] truncate">{session.user?.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem className="text-xs text-muted-foreground">
                    {session.user?.email}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/" })}>
                    <LogOut className="mr-2 h-4 w-4" /> Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {/* Mobile menu button */}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign in</Button>
            </Link>
            <Link href="/register">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        )}
      </div>
      {/* Mobile dropdown */}
      {session && mobileOpen && (
        <div className="border-t md:hidden bg-background p-4 space-y-2">
          <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 p-2 rounded-md hover:bg-muted">
            <LayoutDashboard className="h-4 w-4" /> Dashboard
          </Link>
          <Link href="/search" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 p-2 rounded-md hover:bg-muted">
            <Package className="h-4 w-4" /> Book Cargo
          </Link>
          <Link href="/bookings" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 p-2 rounded-md hover:bg-muted">
            <Package className="h-4 w-4" /> My Bookings
          </Link>
          <button onClick={() => signOut({ callbackUrl: "/" })} className="flex items-center gap-2 p-2 rounded-md hover:bg-muted w-full text-left text-destructive">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      )}
    </header>
  );
}
