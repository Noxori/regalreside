import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { cn } from "@/lib/utils";

type Msg = { from: "bot" | "user"; text: string };

const FAQS: { q: string; keywords: string[]; a: string }[] = [
  {
    q: "How do I apply?",
    keywords: ["apply", "application", "rent it", "lease it"],
    a: "Applying is easy! Use the “Apply Now” button on any listing to start our secure 4-step application. It takes about 10 minutes and your data is encrypted.",
  },
  {
    q: "What's your pet policy?",
    keywords: ["pet", "dog", "cat", "animal"],
    a: "Most of our homes are pet-friendly! Policies vary by property — typically up to 2 pets with a refundable deposit ($250–$500). Check the listing's “Lease Terms” for specifics.",
  },
  {
    q: "Can I schedule a tour?",
    keywords: ["tour", "visit", "viewing", "see the", "showing"],
    a: "Absolutely. Leave your email or phone below and an agent will reach out within one business day to arrange a private tour.",
  },
  {
    q: "What's the rent for a property?",
    keywords: ["rent", "price", "cost", "how much", "monthly"],
    a: "Our current homes range from $3,850 to $7,900/mo. You can filter by budget on the Listings page to find the right fit.",
  },
];

const QUICK = ["How do I apply?", "What's your pet policy?", "Can I schedule a tour?"];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [autoOpened, setAutoOpened] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: "Hi! How can we help you today? 👋" },
  ]);
  const [input, setInput] = useState("");
  const [lead, setLead] = useState("");
  const [leadSent, setLeadSent] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-open after 5 seconds (once)
  useEffect(() => {
    const t = setTimeout(() => {
      if (!autoOpened) {
        setOpen(true);
        setAutoOpened(true);
      }
    }, 5000);
    return () => clearTimeout(t);
  }, [autoOpened]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  const reply = (text: string): string => {
    const t = text.toLowerCase();
    const match = FAQS.find((f) => f.keywords.some((k) => t.includes(k)));
    if (match) return match.a;
    return "Great question! I can help with applications, pricing, tours, and pet policies. Share your email or phone below and an agent will follow up personally.";
  };

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((m) => [...m, { from: "user", text: clean }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", text: reply(clean) }]);
    }, 500);
  };

  const submitLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lead.trim()) return;
    setLeadSent(true);
    setMessages((m) => [
      ...m,
      { from: "user", text: lead },
      { from: "bot", text: "Thank you! An agent will reach out within one business day. 🙏" },
    ]);
    setLead("");
  };

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open chat"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-card transition-transform duration-300 hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {/* Panel */}
      <div
        className={cn(
          "fixed bottom-24 right-6 z-50 w-[22rem] max-w-[calc(100vw-3rem)] overflow-hidden rounded-2xl bg-primary text-primary-foreground shadow-card transition-all duration-300",
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-gold-foreground">
            <MessageCircle className="h-4 w-4" />
          </span>
          <div>
            <p className="font-heading text-sm font-semibold">Concierge</p>
            <p className="text-xs text-white/60">Typically replies instantly</p>
          </div>
        </div>

        <div ref={scrollRef} className="max-h-72 space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((m, i) => (
            <div key={i} className={cn("flex", m.from === "user" ? "justify-end" : "justify-start")}>
              <p
                className={cn(
                  "max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
                  m.from === "user"
                    ? "rounded-br-sm bg-gold text-gold-foreground"
                    : "rounded-bl-sm bg-white/10 text-white",
                )}
              >
                {m.text}
              </p>
            </div>
          ))}

          <div className="flex flex-wrap gap-2 pt-1">
            {QUICK.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/80 transition-colors hover:border-gold hover:text-gold"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {!leadSent && (
          <form onSubmit={submitLead} className="px-4 pb-2">
            <input
              value={lead}
              onChange={(e) => setLead(e.target.value)}
              placeholder="Your email or phone for a follow-up"
              className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
            />
          </form>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 border-t border-white/10 px-4 py-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message…"
            className="flex-1 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold text-gold-foreground transition-transform hover:scale-105"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </>
  );
}
