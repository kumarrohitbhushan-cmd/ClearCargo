import { Navbar } from "@/components/navbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-6">
        {children}
      </main>
      <footer className="border-t py-3">
        <div className="container mx-auto px-4 text-center text-xs text-muted-foreground">
          &copy; 2026 ClearCargo. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
