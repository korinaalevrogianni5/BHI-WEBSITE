import { Link } from "@tanstack/react-router";
import { useState, type ReactNode, useCallback } from "react";
import { Apple, Smartphone, X, Linkedin, Instagram } from "lucide-react";
import { CookieBanner } from "./CookieBanner";
import { WaitlistForm } from "./WaitlistForm";
import logoAsset from "@/assets/bhi-logo.png.asset.json";

const APP_STORE_URL = "https://apps.apple.com/pk/app/bhi-beauty-health-index/id6759096347";
const PLAY_STORE_URL = "https://play.google.com/store";

export const APP_STORE_LINK = APP_STORE_URL;
export const useOpenDownload = () =>
  useCallback(() => {
    if (typeof window !== "undefined") window.open(APP_STORE_URL, "_blank", "noopener,noreferrer");
  }, []);

export function SiteShell({ children }: { children: ReactNode }) {
  const [popupOpen, setPopupOpen] = useState(false);


  return (
    <>

      <div className="min-h-screen bhi-bg text-foreground overflow-x-hidden">
        <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/40 border-b border-white/40">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center">
              <img src={logoAsset.url} alt="BHI · Beauty Health Index" className="h-9 w-auto" />
            </Link>
            <nav className="hidden md:flex items-center gap-8 text-sm text-foreground/70">
              <Link to="/" className="hover:text-foreground" activeOptions={{ exact: true }} activeProps={{ className: "text-foreground font-semibold" }}>Home</Link>
              <Link to="/what-bhi-is" className="hover:text-foreground" activeProps={{ className: "text-foreground font-semibold" }}>What BHI is</Link>
              <Link to="/app" className="hover:text-foreground" activeProps={{ className: "text-foreground font-semibold" }}>The App</Link>
              <Link to="/science" className="hover:text-foreground" activeProps={{ className: "text-foreground font-semibold" }}>Science</Link>
              <Link to="/team" className="hover:text-foreground" activeProps={{ className: "text-foreground font-semibold" }}>The Team</Link>
            </nav>
            <a href={APP_STORE_URL} target="_blank" rel="noreferrer" className="bhi-btn px-4 py-2 text-sm">Get the App</a>
          </div>
        </header>

        {children}

        <footer className="border-t border-white/60 bg-white/30 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-6 py-14 text-center">
            <p className="uppercase tracking-[0.18em] text-xs text-foreground/55">Newsletter</p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">Sign up for new features &amp; updates.</h3>
            <p className="mt-2 text-foreground/65 text-sm max-w-md mx-auto">Research drops, product news and the public launch. No spam, ever.</p>
            <div className="mt-6">
              <WaitlistForm source="footer" />
            </div>
            <p className="mt-8 text-sm text-foreground/65">
              Contact us:{" "}
              <a href="mailto:info@beautyhealthindex.com" className="font-medium text-foreground hover:underline underline-offset-4">
                info@beautyhealthindex.com
              </a>
            </p>
          </div>
          <div className="border-t border-white/60 px-6 py-6 max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-foreground/55">
              <p>© {new Date().getFullYear()} BHI · The Beauty Health Index.</p>
              <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
                <nav className="flex items-center gap-5">
                  <Link to="/faq" className="hover:text-foreground">FAQ</Link>
                  <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
                  <Link to="/terms" className="hover:text-foreground">Terms</Link>
                </nav>
                <div className="flex items-center gap-4">
                  <span className="uppercase tracking-[0.18em] text-xs text-foreground/45">Follow</span>
                  <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full border border-foreground/15 bg-white/60 hover:bg-white hover:text-foreground flex items-center justify-center transition">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-foreground/15 bg-white/60 hover:bg-white hover:text-foreground flex items-center justify-center transition">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href="#" aria-label="TikTok" className="w-9 h-9 rounded-full border border-foreground/15 bg-white/60 hover:bg-white hover:text-foreground flex items-center justify-center transition">
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                      <path d="M16.6 5.82a4.28 4.28 0 0 1-3.77-2.32h-2.9v12.18a2.6 2.6 0 1 1-2.6-2.6c.27 0 .53.04.78.12V10.2a5.7 5.7 0 0 0-.78-.05 5.6 5.6 0 1 0 5.6 5.6V9.34a7.2 7.2 0 0 0 4.2 1.35V7.78a4.27 4.27 0 0 1-.53-.05V5.82z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>

        {popupOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in" onClick={() => setPopupOpen(false)}>
            <div onClick={(e) => e.stopPropagation()} className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-in slide-in-from-bottom-8 zoom-in-95">
              <button onClick={() => setPopupOpen(false)} className="absolute right-4 top-4 text-foreground/40 hover:text-foreground"><X className="w-5 h-5" /></button>
              <div className="w-16 h-16 rounded-2xl bhi-grad-bg shadow-lg flex items-center justify-center mx-auto">
                <Smartphone className="w-7 h-7 text-white" />
              </div>
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-center">Get your BHI score</h3>
              <p className="mt-2 text-foreground/65 text-center text-sm">Download the app and turn your reflection into data in under 60 seconds.</p>
              <div className="mt-6 flex flex-col gap-3">
                <a href={APP_STORE_URL} target="_blank" rel="noreferrer" className="bhi-btn justify-center py-3.5"><Apple className="w-4 h-4" /> Download on App Store</a>
                <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer" className="py-3.5 rounded-full border border-foreground/15 hover:bg-foreground/5 transition font-medium text-center inline-flex items-center justify-center gap-2">
                  <Smartphone className="w-4 h-4" /> Get it on Google Play
                </a>
              </div>
              <div className="mt-6 pt-5 border-t border-foreground/10">
                <PopupNewsletter />
              </div>
            </div>
          </div>
        )}

        <CookieBanner />
      </div>
    </>
  );
}

function PopupNewsletter() {
  const [optIn, setOptIn] = useState(true);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!optIn || !email) return;
    setStatus("loading");
    const { supabase } = await import("@/integrations/supabase/client");
    const { error } = await supabase
      .from("waitlist_emails")
      .insert({ email: email.trim(), source: "download_popup" });
    if (error && error.code !== "23505") {
      setStatus("error");
      return;
    }
    setStatus("done");
  };

  if (status === "done") {
    return (
      <p className="text-sm text-center text-foreground/70">
        Thanks — we'll keep you posted on what's new.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <label className="flex items-start gap-2 text-sm text-foreground/75 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={optIn}
          onChange={(e) => setOptIn(e.target.checked)}
          className="mt-0.5 w-4 h-4 rounded border-foreground/30 accent-[#5b4bff]"
        />
        <span>Sign me up for the newsletter and new features</span>
      </label>
      {optIn && (
        <div className="flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 rounded-full bg-white border border-foreground/15 px-4 py-2.5 text-sm placeholder:text-foreground/40 focus:outline-none focus:border-foreground/40 transition"
            disabled={status === "loading"}
          />
          <button
            type="submit"
            disabled={status === "loading" || !email}
            className="px-4 py-2.5 rounded-full text-sm font-medium bg-foreground text-background hover:opacity-90 transition disabled:opacity-50"
          >
            {status === "loading" ? "…" : "Subscribe"}
          </button>
        </div>
      )}
      {status === "error" && (
        <p className="text-xs text-red-600 text-center">Something went wrong. Try again.</p>
      )}
    </form>
  );
}
