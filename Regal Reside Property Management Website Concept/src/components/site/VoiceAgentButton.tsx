import { useEffect, useRef, useState } from "react";
import { Mic, Send, X } from "lucide-react";
import { cn } from "@/lib/utils";

// Minimal typing for the Web Speech API (not in standard lib DOM types).
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
};

function getRecognition(): SpeechRecognitionLike | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition ||
    (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition;
  return Ctor ? new Ctor() : null;
}

function respond(text: string): string {
  const t = text.toLowerCase();
  if (t.includes("2") && t.includes("bed")) return "Showing 2-bedroom homes. Try the Listings page and filter “2 beds”.";
  if (t.includes("bedroom") || t.includes("apartment")) return "We have 1–3 bedroom homes available. Visit Listings to filter by size.";
  if (t.includes("rent") || t.includes("price")) return "Our homes range from $3,850 to $7,900 per month. I can help you narrow it down on the Listings page.";
  if (t.includes("pay")) return "You can pay rent securely in the Tenant Portal under “Pay Rent”.";
  if (t.includes("agent") || t.includes("human")) return "Connecting you to an agent — please leave your details on the Contact page and we'll call you back.";
  return "I can help you find homes, check rent, pay rent, or connect to an agent. What would you like?";
}

export function VoiceAgentButton() {
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const [transcript, setTranscript] = useState("");
  const [answer, setAnswer] = useState("Tap the mic and ask me anything — try “Show me 2-bedroom apartments.”");
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    setSupported(getRecognition() !== null);
  }, []);

  const speak = (text: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1;
    window.speechSynthesis.speak(u);
  };

  const handleResult = (text: string) => {
    setTranscript(text);
    const a = respond(text);
    setAnswer(a);
    speak(a);
  };

  const toggleListen = () => {
    if (!supported) return;
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const rec = getRecognition();
    if (!rec) {
      setSupported(false);
      return;
    }
    recRef.current = rec;
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      handleResult(text);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    setTranscript("");
    setListening(true);
    rec.start();
  };

  return (
    <>
      {/* Floating mic — sits above the chat launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open voice assistant"
        className="group fixed bottom-24 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-gold-foreground shadow-gold transition-transform duration-300 hover:scale-105"
      >
        <Mic className="h-5 w-5" />
      </button>

      <div
        className={cn(
          "fixed bottom-40 right-6 z-50 w-[20rem] max-w-[calc(100vw-3rem)] overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-card transition-all duration-300",
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-gold-foreground">
              <Mic className="h-4 w-4" />
            </span>
            <p className="font-heading text-sm font-semibold text-primary">Voice Assistant</p>
          </div>
          <button onClick={() => setOpen(false)} aria-label="Close" className="text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 px-5 py-5">
          {!supported ? (
            <p className="rounded-lg bg-secondary px-3 py-2 text-sm text-muted-foreground">
              Voice not supported on this browser. Try typing in the chat instead!
            </p>
          ) : (
            <>
              {transcript && (
                <p className="text-xs text-muted-foreground">
                  You said: <span className="text-foreground">“{transcript}”</span>
                </p>
              )}
              <p className="rounded-lg bg-secondary px-3.5 py-2.5 text-sm leading-relaxed text-foreground">
                {answer}
              </p>
              <button
                onClick={toggleListen}
                className={cn(
                  "flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors",
                  listening
                    ? "bg-destructive text-destructive-foreground"
                    : "bg-primary text-primary-foreground hover:bg-primary/90",
                )}
              >
                {listening ? (
                  <>
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-current" />
                    </span>
                    Listening… tap to stop
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4" /> Tap to speak
                  </>
                )}
              </button>
              <p className="flex items-center justify-center gap-1.5 text-[0.7rem] text-muted-foreground">
                <Send className="h-3 w-3" /> Try: “How do I pay rent?” · “Connect me to an agent.”
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}
