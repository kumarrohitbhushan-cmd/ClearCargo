import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

// ─── Quick action definitions returned to client ─────────────────
const mainMenu = [
  { label: "Track my booking", action: "track_booking" },
  { label: "Search rates", action: "search_rates" },
  { label: "My recent bookings", action: "recent_bookings" },
  { label: "Popular routes", action: "popular_routes" },
  { label: "How to book", action: "how_to_book" },
];

const backToMenu = [{ label: "Back to main menu", action: "main_menu" }];

// ─── POST handler ────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    const body = await req.json();
    const { action, message } = body;

    switch (action) {
      // ── Track Booking ───────────────────────────
      case "track_booking": {
        if (!session?.user) {
          return reply(
            "To track your booking, please **log in** first! 🔐\n\nOnce logged in, I can show you real-time status of all your shipments.",
            [{ label: "How to book", action: "how_to_book" }, ...backToMenu]
          );
        }
        return reply(
          "Sure! 📦 Please share your **booking reference** (e.g. `CP-260225-12345`) or **AWB number**, and I'll look it up for you!",
          [{ label: "My recent bookings", action: "recent_bookings" }, ...backToMenu]
        );
      }

      // ── Lookup specific booking ref ─────────────
      case "lookup_booking": {
        if (!session?.user) {
          return reply("Please **log in** to track bookings. 🔐", backToMenu);
        }
        const ref = body.ref?.trim();
        if (!ref) {
          return reply("I need a booking reference or AWB number to look up. Could you share that? 😊", backToMenu);
        }

        const booking = await prisma.booking.findFirst({
          where: {
            userId: (session.user as any).id,
            OR: [
              { bookingRef: { contains: ref, mode: "insensitive" } },
              { awbNumber: { contains: ref, mode: "insensitive" } },
            ],
          },
          include: { origin: true, destination: true },
        });

        if (!booking) {
          return reply(
            `I couldn't find a booking matching **"${ref}"**. 🤔\n\nDouble-check the reference and try again, or browse your recent bookings.`,
            [{ label: "My recent bookings", action: "recent_bookings" }, ...backToMenu]
          );
        }

        const status = formatStatus(booking.status);
        return reply(
          `✈️ **Booking Found!**\n\n` +
            `📋 **Ref:** \`${booking.bookingRef}\`\n` +
            `📄 **AWB:** \`${booking.awbNumber}\`\n` +
            `🛫 **Route:** ${booking.origin.code} → ${booking.destination.code}\n` +
            `📦 **Weight:** ${booking.totalGrossWeight} kg\n` +
            `💰 **Amount:** $${booking.totalAmount}\n` +
            `📊 **Status:** ${status}\n` +
            `📅 **Created:** ${new Date(booking.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`,
          [{ label: "My recent bookings", action: "recent_bookings" }, ...backToMenu]
        );
      }

      // ── Recent Bookings ─────────────────────────
      case "recent_bookings": {
        if (!session?.user) {
          return reply("Please **log in** to see your bookings! 🔐", backToMenu);
        }

        const bookings = await prisma.booking.findMany({
          where: { userId: (session.user as any).id },
          include: { origin: true, destination: true },
          orderBy: { createdAt: "desc" },
          take: 5,
        });

        if (bookings.length === 0) {
          return reply(
            "You don't have any bookings yet! 📭\n\nReady to make your first shipment? I can help you get started!",
            [{ label: "How to book", action: "how_to_book" }, { label: "Search rates", action: "search_rates" }, ...backToMenu]
          );
        }

        let msg = `📋 **Your Recent Bookings** (${bookings.length}):\n\n`;
        bookings.forEach((b, i) => {
          const status = formatStatus(b.status);
          msg += `**${i + 1}.** \`${b.bookingRef}\` — ${b.origin.code} → ${b.destination.code} • ${b.totalGrossWeight}kg • ${status}\n`;
        });
        msg += `\nWant details on a specific one? Just share the booking reference! 🔍`;

        return reply(msg, [
          { label: "New booking", action: "new_booking" },
          { label: "Track a booking", action: "track_booking" },
          ...backToMenu,
        ]);
      }

      // ── Search Rates ────────────────────────────
      case "search_rates": {
        return reply(
          "🔎 To search rates, head over to the **Search** page where you can:\n\n" +
            "• Select origin & destination airports\n" +
            "• Enter shipment weight\n" +
            "• Pick your preferred date\n" +
            "• Compare **Standard**, **Express** & **Priority** tiers\n\n" +
            "Would you like me to tell you about our popular routes?",
          [
            { label: "Popular routes", action: "popular_routes" },
            { label: "Start a new booking", action: "new_booking" },
            ...backToMenu,
          ]
        );
      }

      // ── Popular Routes ──────────────────────────
      case "popular_routes": {
        const routes = await prisma.rate.findMany({
          include: { origin: true, destination: true },
          take: 50,
        });

        // Aggregate route popularity
        const routeMap = new Map<string, { origin: string; dest: string; minRate: number; count: number }>();
        routes.forEach((r) => {
          const key = `${r.origin.code}-${r.destination.code}`;
          const existing = routeMap.get(key);
          const rateNum = Number(r.ratePerKg);
          if (existing) {
            existing.count++;
            existing.minRate = Math.min(existing.minRate, rateNum);
          } else {
            routeMap.set(key, { origin: r.origin.code, dest: r.destination.code, minRate: rateNum, count: 1 });
          }
        });

        const top = Array.from(routeMap.values())
          .sort((a, b) => b.count - a.count)
          .slice(0, 6);

        let msg = "🌍 **Popular Cargo Routes:**\n\n";
        top.forEach((r, i) => {
          msg += `**${i + 1}.** ${r.origin} → ${r.dest} — from **$${r.minRate.toFixed(2)}/kg**\n`;
        });
        msg += "\nReady to book? Head to the **Search** page! ✈️";

        return reply(msg, [
          { label: "Start a new booking", action: "new_booking" },
          { label: "Search rates", action: "search_rates" },
          ...backToMenu,
        ]);
      }

      // ── How to Book ─────────────────────────────
      case "how_to_book": {
        return reply(
          "📘 **How to Book on ClearCargo:**\n\n" +
            "**Step 1:** Go to **Search** and enter your origin, destination, weight & date\n\n" +
            "**Step 2:** Browse available flights and choose a pricing tier:\n" +
            "  • 🟢 **Standard** — Best value\n" +
            "  • 🟡 **Express** — Faster transit\n" +
            "  • 🔴 **Priority** — Next-flight guarantee\n\n" +
            "**Step 3:** Fill in shipment details, add **add-ons** like insurance, GPS tracking, or customs clearance\n\n" +
            "**Step 4:** Review & confirm — you'll get a booking reference and AWB instantly! 🎉\n\n" +
            "It takes less than 2 minutes!",
          [
            { label: "Start a new booking", action: "new_booking" },
            { label: "Search rates", action: "search_rates" },
            ...backToMenu,
          ]
        );
      }

      // ── New Booking ─────────────────────────────
      case "new_booking": {
        return reply(
          "Let's get your cargo moving! 🚀\n\nHead to the **Search** page to find the best rates and flights for your shipment.\n\nI'll be right here if you need any help along the way! 😊",
          [{ label: "How to book", action: "how_to_book" }, ...backToMenu]
        );
      }

      // ── Support ─────────────────────────────────
      case "support": {
        return reply(
          "💬 **Need Help?**\n\n" +
            "I can assist with most questions! Just type your question below.\n\n" +
            "For urgent matters, you can reach our team:\n" +
            "📧 **Email:** support@clearcargo.com\n" +
            "📞 **Phone:** +971 4 123 4567\n" +
            "🕐 **Hours:** 24/7 for cargo operations\n\n" +
            "What would you like to know?",
          backToMenu
        );
      }

      // ── Main Menu ───────────────────────────────
      case "main_menu": {
        const name = session?.user?.name?.split(" ")[0] || "there";
        return reply(`Sure, ${name}! What can I help you with? 😊`, mainMenu);
      }

      // ── Free Text ───────────────────────────────
      case "free_text": {
        return handleFreeText(message || "", session);
      }

      default:
        return reply("I'm not sure what you mean. Let me show you what I can help with! 😊", mainMenu);
    }
  } catch (error) {
    console.error("Chatbot error:", error);
    return reply("Oops! Something went wrong on my end. Please try again! 🙈", mainMenu);
  }
}

// ─── Free‑text intent classification ─────────────────────────────
async function handleFreeText(message: string, session: any) {
  const lower = message.toLowerCase().trim();

  // Booking reference pattern
  const refMatch = lower.match(/cp[-\s]?\d{6}[-\s]?\d{3,5}/i) || lower.match(/\d{3}[-\s]\d{7,8}/);
  if (refMatch) {
    // Looks like a booking ref or AWB — look it up
    if (!session?.user) {
      return reply("I see what looks like a booking reference! Please **log in** to track it. 🔐", backToMenu);
    }

    const ref = refMatch[0].replace(/\s/g, "");
    const booking = await prisma.booking.findFirst({
      where: {
        userId: (session.user as any).id,
        OR: [
          { bookingRef: { contains: ref, mode: "insensitive" } },
          { awbNumber: { contains: ref, mode: "insensitive" } },
        ],
      },
      include: { origin: true, destination: true },
    });

    if (booking) {
      const status = formatStatus(booking.status);
      return reply(
        `✈️ **Found it!**\n\n` +
          `📋 **Ref:** \`${booking.bookingRef}\`\n` +
          `📄 **AWB:** \`${booking.awbNumber}\`\n` +
          `🛫 **Route:** ${booking.origin.code} → ${booking.destination.code}\n` +
          `📦 **Weight:** ${booking.totalGrossWeight} kg\n` +
          `💰 **Amount:** $${booking.totalAmount}\n` +
          `📊 **Status:** ${status}`,
        [{ label: "My recent bookings", action: "recent_bookings" }, ...backToMenu]
      );
    }

    return reply(
      `I couldn't find a booking matching **"${ref}"**. Could you double-check? 🤔`,
      [{ label: "My recent bookings", action: "recent_bookings" }, ...backToMenu]
    );
  }

  // Keyword matching
  if (matches(lower, ["track", "status", "where", "shipment status", "find booking", "booking status"])) {
    return reply(
      "I can help you track a booking! 📦\n\nPlease share your **booking reference** (e.g. `CP-260225-12345`) or **AWB number**.",
      [{ label: "My recent bookings", action: "recent_bookings" }, ...backToMenu]
    );
  }

  if (matches(lower, ["rate", "price", "cost", "how much", "pricing", "charge", "tariff", "quote"])) {
    return reply(
      "💰 Great question! Our rates depend on the route, weight, and service tier.\n\n" +
        "We offer **3 pricing tiers:**\n" +
        "• 🟢 **Standard** — Most affordable\n" +
        "• 🟡 **Express** — 20% premium, faster transit\n" +
        "• 🔴 **Priority** — 50% premium, next-flight guarantee\n\n" +
        "Use the **Search** page for instant rate quotes!",
      [{ label: "Search rates", action: "search_rates" }, { label: "Popular routes", action: "popular_routes" }, ...backToMenu]
    );
  }

  if (matches(lower, ["book", "new booking", "create", "ship", "send cargo", "make booking"])) {
    return reply(
      "Let's book your shipment! 🚀\n\nHead to the **Search** page, pick your route, and I'll guide you through the rest!",
      [{ label: "How to book", action: "how_to_book" }, { label: "Start a new booking", action: "new_booking" }, ...backToMenu]
    );
  }

  if (matches(lower, ["booking", "my booking", "bookings", "order", "orders"])) {
    if (session?.user) {
      // Fetch a count
      const count = await prisma.booking.count({ where: { userId: (session.user as any).id } });
      return reply(
        `You have **${count}** booking${count !== 1 ? "s" : ""} on record. Want to see the recent ones? 📋`,
        [{ label: "My recent bookings", action: "recent_bookings" }, { label: "Track a booking", action: "track_booking" }, ...backToMenu]
      );
    }
    return reply("Please **log in** to view your bookings! 🔐", backToMenu);
  }

  if (matches(lower, ["route", "destination", "where can", "airport", "hub", "cities"])) {
    return reply(
      "✈️ ClearCargo operates across **20 major cargo hubs** worldwide including Dubai (DXB), London (LHR), New York (JFK), Singapore (SIN), Frankfurt (FRA), Hong Kong (HKG), Mumbai (BOM) and many more!\n\nWant to see our top routes?",
      [{ label: "Popular routes", action: "popular_routes" }, ...backToMenu]
    );
  }

  if (matches(lower, ["insurance", "addon", "add-on", "gps", "tracking", "customs", "dangerous", "temperature"])) {
    return reply(
      "🛡️ **Our Add-on Services:**\n\n" +
        "• **Cargo Insurance** — Protect your shipment\n" +
        "• **GPS Live Tracking** — Real-time visibility\n" +
        "• **Customs Clearance** — Hassle-free import/export\n" +
        "• **Dangerous Goods Handling** — Certified DG service\n" +
        "• **Temperature Control** — For perishables & pharma\n" +
        "• **Priority Handling** — First-off loading\n" +
        "• And 6 more!\n\n" +
        "All add-ons are available during the booking process on the **Shipment** page. 📦",
      [{ label: "How to book", action: "how_to_book" }, ...backToMenu]
    );
  }

  if (matches(lower, ["help", "support", "contact", "phone", "email", "agent", "human"])) {
    return reply(
      "I'm here to help! 💪\n\nFor anything I can't handle, our support team is available:\n" +
        "📧 support@clearcargo.com\n📞 +971 4 123 4567\n🕐 Available 24/7\n\nWhat else can I help with?",
      mainMenu
    );
  }

  if (matches(lower, ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"])) {
    const name = session?.user?.name?.split(" ")[0] || "there";
    return reply(`Hey ${name}! 👋 Great to see you! How can I help today?`, mainMenu);
  }

  if (matches(lower, ["thank", "thanks", "thx", "appreciate"])) {
    return reply("You're welcome! 😊 Happy to help. Anything else I can do for you?", mainMenu);
  }

  if (matches(lower, ["bye", "goodbye", "see you", "later"])) {
    return reply("See you soon! 👋 Have a great day. I'm always here when you need me! ✈️", []);
  }

  // Default fallback
  return reply(
    "Hmm, I'm not sure I understood that. 🤔\n\nHere are some things I can help with — or just ask me about **bookings**, **rates**, **routes**, or **tracking**!",
    mainMenu
  );
}

// ─── Helpers ─────────────────────────────────────────────────────
function reply(message: string, quickActions: { label: string; action: string }[]) {
  return NextResponse.json({ message, quickActions });
}

function matches(text: string, keywords: string[]): boolean {
  return keywords.some((kw) => text.includes(kw));
}

function formatStatus(status: string): string {
  const map: Record<string, string> = {
    confirmed: "✅ Confirmed",
    pending: "⏳ Pending",
    in_transit: "🛫 In Transit",
    delivered: "📬 Delivered",
    cancelled: "❌ Cancelled",
    draft: "📝 Draft",
  };
  return map[status] || `📊 ${status}`;
}
