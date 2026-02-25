"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  MessageCircle,
  X,
  Send,
  Package,
  Search,
  HelpCircle,
  Plane,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
  Bot,
  User,
  Loader2,
  RotateCcw,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────
type MessageRole = "alex" | "user";

interface QuickAction {
  label: string;
  icon: React.ReactNode;
  action: string;
}

interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  quickActions?: QuickAction[];
  isTyping?: boolean;
}

// ─── Quick action sets ───────────────────────────────────────────
const MAIN_ACTIONS: QuickAction[] = [
  { label: "Track my booking", icon: <Package className="h-3.5 w-3.5" />, action: "track_booking" },
  { label: "Search rates", icon: <Search className="h-3.5 w-3.5" />, action: "search_rates" },
  { label: "My recent bookings", icon: <Clock className="h-3.5 w-3.5" />, action: "recent_bookings" },
  { label: "Popular routes", icon: <MapPin className="h-3.5 w-3.5" />, action: "popular_routes" },
  { label: "How to book", icon: <HelpCircle className="h-3.5 w-3.5" />, action: "how_to_book" },
  { label: "Talk to support", icon: <MessageCircle className="h-3.5 w-3.5" />, action: "support" },
];

// ─── Helper ──────────────────────────────────────────────────────
let msgCounter = 0;
function uid() {
  return `msg_${Date.now()}_${++msgCounter}`;
}

// ─── Component ───────────────────────────────────────────────────
export function AlexChatbot() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto‑scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Focus input when opened
  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  // Greeting on first open
  useEffect(() => {
    if (open && !hasGreeted) {
      const name = session?.user?.name?.split(" ")[0] || "there";
      setMessages([
        {
          id: uid(),
          role: "alex",
          content: `Hey ${name}! 👋 I'm **Alex**, your cargo assistant. How can I help you today?`,
          timestamp: new Date(),
          quickActions: MAIN_ACTIONS,
        },
      ]);
      setHasGreeted(true);
    }
  }, [open, hasGreeted, session]);

  // ─── Send to API ─────────────────────────────────
  const sendToApi = useCallback(
    async (action: string, payload: Record<string, string> = {}) => {
      setLoading(true);

      // Show typing indicator
      const typingId = uid();
      setMessages((prev) => [
        ...prev,
        { id: typingId, role: "alex", content: "", timestamp: new Date(), isTyping: true },
      ]);

      try {
        const res = await fetch("/api/chatbot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, ...payload }),
        });

        const data = await res.json();

        // Remove typing indicator and add real response
        setMessages((prev) => {
          const without = prev.filter((m) => m.id !== typingId);
          return [
            ...without,
            {
              id: uid(),
              role: "alex",
              content: data.message,
              timestamp: new Date(),
              quickActions: data.quickActions
                ? data.quickActions.map((a: any) => ({
                    label: a.label,
                    icon: getIconForAction(a.action),
                    action: a.action,
                  }))
                : undefined,
            },
          ];
        });
      } catch {
        setMessages((prev) => {
          const without = prev.filter((m) => m.id !== typingId);
          return [
            ...without,
            {
              id: uid(),
              role: "alex",
              content: "Oops! Something went wrong. Let me try again — or you can ask me anything! 😊",
              timestamp: new Date(),
              quickActions: MAIN_ACTIONS,
            },
          ];
        });
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // ─── Handle quick action click ──────────────────
  const handleQuickAction = useCallback(
    (action: string, label: string) => {
      setMessages((prev) => [
        ...prev,
        { id: uid(), role: "user", content: label, timestamp: new Date() },
      ]);
      sendToApi(action);
    },
    [sendToApi]
  );

  // ─── Handle free text ───────────────────────────
  const handleSend = useCallback(() => {
    const text = input.trim();
    if (!text || loading) return;

    setMessages((prev) => [
      ...prev,
      { id: uid(), role: "user", content: text, timestamp: new Date() },
    ]);
    setInput("");
    sendToApi("free_text", { message: text });
  }, [input, loading, sendToApi]);

  // ─── Reset chat ─────────────────────────────────
  const handleReset = useCallback(() => {
    const name = session?.user?.name?.split(" ")[0] || "there";
    setMessages([
      {
        id: uid(),
        role: "alex",
        content: `Fresh start! 🔄 What can I help you with, ${name}?`,
        timestamp: new Date(),
        quickActions: MAIN_ACTIONS,
      },
    ]);
  }, [session]);

  // ─── Render ─────────────────────────────────────
  return (
    <>
      {/* ── Floating Button ──────────────────────── */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={`fixed bottom-6 right-6 z-[9999] flex items-center justify-center rounded-full shadow-2xl transition-all duration-300 ${
          open
            ? "h-12 w-12 bg-muted-foreground/80 hover:bg-muted-foreground"
            : "h-14 w-14 bg-primary hover:bg-primary/90 animate-bounce-slow"
        }`}
        aria-label={open ? "Close chat" : "Chat with Alex"}
      >
        {open ? (
          <X className="h-5 w-5 text-white" />
        ) : (
          <div className="relative">
            <Bot className="h-6 w-6 text-primary-foreground" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
            </span>
          </div>
        )}
      </button>

      {/* ── Chat Window ──────────────────────────── */}
      <div
        className={`fixed bottom-24 right-6 z-[9998] w-[370px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border bg-background shadow-2xl transition-all duration-300 ${
          open
            ? "scale-100 opacity-100 translate-y-0"
            : "scale-95 opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="relative bg-primary px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-foreground/20">
              <Bot className="h-5 w-5 text-primary-foreground" />
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-primary bg-green-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-primary-foreground">Alex</span>
                <Sparkles className="h-3.5 w-3.5 text-primary-foreground/70" />
              </div>
              <p className="text-xs text-primary-foreground/70">ClearCargo Assistant • Online</p>
            </div>
            <button
              onClick={handleReset}
              className="rounded-full p-1.5 text-primary-foreground/60 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              title="New conversation"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
          {/* Decorative wave */}
          <svg className="absolute -bottom-px left-0 right-0 w-full" height="12" viewBox="0 0 370 12" preserveAspectRatio="none">
            <path d="M0 12 Q92.5 0 185 6 Q277.5 12 370 0 L370 12Z" fill="hsl(var(--background))" />
          </svg>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="h-[360px] overflow-y-auto px-4 py-3 space-y-3 scroll-smooth">
          {messages.map((msg) => (
            <div key={msg.id}>
              {msg.role === "alex" ? (
                <div className="flex gap-2 max-w-[92%]">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                    <Bot className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <div className="space-y-2">
                    {msg.isTyping ? (
                      <div className="rounded-2xl rounded-tl-sm bg-muted px-3.5 py-2.5">
                        <div className="flex items-center gap-1">
                          <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:0ms]" />
                          <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:150ms]" />
                          <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:300ms]" />
                        </div>
                      </div>
                    ) : (
                      <div
                        className="rounded-2xl rounded-tl-sm bg-muted px-3.5 py-2.5 text-sm leading-relaxed"
                        dangerouslySetInnerHTML={{
                          __html: formatMessage(msg.content),
                        }}
                      />
                    )}
                    {/* Quick Actions */}
                    {msg.quickActions && msg.quickActions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {msg.quickActions.map((qa, i) => (
                          <button
                            key={i}
                            onClick={() => handleQuickAction(qa.action, qa.label)}
                            disabled={loading}
                            className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-xs font-medium text-foreground/80 hover:bg-primary/5 hover:border-primary/30 hover:text-primary transition-all duration-200 disabled:opacity-50"
                          >
                            {qa.icon}
                            {qa.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex justify-end">
                  <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-primary px-3.5 py-2.5 text-sm text-primary-foreground leading-relaxed">
                    {msg.content}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="border-t bg-background px-3 py-2.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              disabled={loading}
              className="flex-1 rounded-full border-muted-foreground/20 bg-muted/50 text-sm placeholder:text-muted-foreground/50 focus-visible:ring-primary/30"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || loading}
              className="h-9 w-9 shrink-0 rounded-full"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </form>
          <p className="mt-1.5 text-center text-[10px] text-muted-foreground/50">
            Powered by Alex AI • ClearCargo
          </p>
        </div>
      </div>
    </>
  );
}

// ─── Util: icon for action ───────────────────────────────────────
function getIconForAction(action: string) {
  switch (action) {
    case "track_booking":
      return <Package className="h-3.5 w-3.5" />;
    case "search_rates":
      return <Search className="h-3.5 w-3.5" />;
    case "recent_bookings":
      return <Clock className="h-3.5 w-3.5" />;
    case "popular_routes":
      return <MapPin className="h-3.5 w-3.5" />;
    case "how_to_book":
      return <HelpCircle className="h-3.5 w-3.5" />;
    case "support":
      return <MessageCircle className="h-3.5 w-3.5" />;
    case "new_booking":
      return <Plane className="h-3.5 w-3.5" />;
    case "main_menu":
      return <ArrowRight className="h-3.5 w-3.5" />;
    default:
      return <Sparkles className="h-3.5 w-3.5" />;
  }
}

// ─── Util: markdown‑lite formatting ──────────────────────────────
function formatMessage(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`(.*?)`/g, '<code class="rounded bg-muted-foreground/10 px-1 py-0.5 text-xs">$1</code>')
    .replace(/\n/g, "<br />");
}
