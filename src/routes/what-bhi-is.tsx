import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { FlaskConical, Sparkles, ArrowRight, X } from "lucide-react";
import { SiteShell, useOpenDownload } from "@/components/SiteShell";
import { domains, type Sub } from "@/lib/bhi-data";

export const Route = createFileRoute("/what-bhi-is")({
  head: () => ({
    meta: [
      { title: "What BHI Is · A Scientific Framework for Facial Aesthetic Health" },
      { name: "description", content: "BHI is the first peer-reviewed framework for facial aesthetic health: 5 biological domains, 40 subsystems, one personalised score that's yours and yours only." },
      { property: "og:title", content: "What BHI Is" },
      { property: "og:description", content: "A scientific framework for facial aesthetic health 5 domains, 40 subsystems, one personalised score." },
    ],
  }),
  component: WhatPage,
});

function WhatPage() {
  const openDownload = useOpenDownload();
  const [activeSub, setActiveSub] = useState<{ domain: string; sub: Sub } | null>(null);
  return (
    <SiteShell>
      <section className="px-6 pt-20 pb-12">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-widest text-[#3a4cff] font-semibold">What is BHI?</p>
          <h1 className="mt-4 text-5xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            A scientific framework for <span className="bhi-grad-text">facial aesthetic health.</span>
          </h1>
          <p className="mt-6 text-foreground/65 text-lg leading-relaxed">
            The Beauty Health Index integrates <b>40 biologically grounded subsystems</b> across <b>5 domains</b> into a single personalised score. Like Whoop or Oura, BHI is longitudinal and yours. The goal is to understand it and improve it relative to yourself.
          </p>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div className="bhi-card p-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-foreground/60">Today's BHI</div>
                <div className="mt-1 text-xs text-foreground/50">Personalised baseline · sample</div>
              </div>
              <div className="text-xs px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold">+4 vs last week</div>
            </div>
            <div className="mt-6 flex items-end gap-3">
              <div className="text-7xl font-bold bhi-grad-text leading-none">67</div>
              <div className="text-sm text-foreground/50 mb-2 max-w-[10rem]">your personalised facial aesthetic health signal</div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {[["74", "Morphologic"], ["62", "Expression"], ["58", "Lifestyle"], ["70", "Skin Quality"], ["56", "Regenerative"]].map(([n, l]) => (
                <div key={l} className="rounded-xl bg-[#efe9ff] px-3 py-2">
                  <span className="text-[#5b4bff] font-bold">{n}</span>
                  <span className="text-foreground/70 ml-2">{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Yours, not theirs.</h2>
            <p className="mt-5 text-foreground/70 leading-relaxed">
              BHI doesn't rank you against models or filters. It builds a baseline of <b>you</b> and tracks how your face shifts as you sleep better, hydrate, train, recover and treat your skin.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/science" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-foreground/10 text-sm font-semibold text-foreground/80 hover:border-[#5b4bff]/40 transition">
                <FlaskConical className="w-4 h-4 text-[#5b4bff]" /> The Science
              </Link>
              <Link to="/science" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-foreground/10 text-sm font-semibold text-foreground/80 hover:border-[#5b4bff]/40 transition">
                <Sparkles className="w-4 h-4 text-[#5b4bff]" /> 5 Domains · 40 Subsystems
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DOMAINS & SUBSYSTEMS */}
      <section className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm uppercase tracking-widest text-[#3a4cff] font-semibold">The Framework</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight">
              5 Domains. <span className="bhi-grad-text">40 Subsystems.</span>
            </h2>
            <p className="mt-5 text-foreground/65 text-lg">
              Every subsystem is biologically grounded and peer-reviewed. Tap any chip to read the science behind it.
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-2 gap-5">
            {domains.map((d) => (
              <div key={d.name} className="bhi-card p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold">{d.name}</h3>
                  <span className="text-[10px] uppercase tracking-widest text-[#5b4bff] bg-[#efe9ff] px-2 py-1 rounded-full font-semibold">{d.tag}</span>
                </div>
                <p className="mt-2 text-foreground/65 text-sm leading-relaxed">{d.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {d.subs.map((s) => (
                    <button
                      key={s.name}
                      onClick={() => setActiveSub({ domain: d.name, sub: s })}
                      className="text-xs px-3 py-1.5 rounded-full bg-[#f1ecff] hover:bg-[#e3d9ff] text-foreground/80 transition cursor-pointer border border-transparent hover:border-[#5b4bff]/30"
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
                <div className="mt-4 text-xs text-foreground/45">{d.subs.length} subsystems</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 bg-white/40">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Ready to see your baseline?</h2>
          <p className="mt-4 text-foreground/65">Your first scan takes under 60 seconds.</p>
          <div className="mt-7 flex flex-wrap gap-3 justify-center">
            <button onClick={openDownload} className="bhi-btn px-7 py-3.5">Download the App</button>
            <Link to="/app" className="px-7 py-3.5 rounded-full border border-foreground/15 bg-white hover:bg-white/80 transition font-medium inline-flex items-center gap-2">
              See inside the app <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {activeSub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in" onClick={() => setActiveSub(null)}>
          <div onClick={(e) => e.stopPropagation()} className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8 animate-in zoom-in-95">
            <button onClick={() => setActiveSub(null)} className="absolute right-4 top-4 text-foreground/40 hover:text-foreground"><X className="w-5 h-5" /></button>
            <div className="text-[10px] uppercase tracking-widest text-[#5b4bff] font-semibold">{activeSub.domain}</div>
            <h3 className="mt-2 text-2xl font-bold tracking-tight">{activeSub.sub.name}</h3>
            <p className="mt-4 text-foreground/70 leading-relaxed">{activeSub.sub.desc}</p>
          </div>
        </div>
      )}
    </SiteShell>
  );
}
