import { createFileRoute, Link } from "@tanstack/react-router";
import { Smartphone, ArrowRight, Clock, Star } from "lucide-react";
import { SiteShell, useOpenDownload } from "@/components/SiteShell";
import { IntroSplash } from "@/components/IntroSplash";
import { testimonials } from "@/lib/bhi-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BHI – The Beauty Health Index | Quantifying Facial Aesthetic Health" },
      { name: "description", content: "The first peer-reviewed framework that turns your face into a personalised facial aesthetic health score across 5 domains and 40 biological subsystems." },
      { property: "og:title", content: "BHI – The Beauty Health Index" },
      { property: "og:description", content: "Turn living well into looking well. A peer-reviewed framework for facial aesthetic health." },
    ],
  }),
  component: Index,
});

function Index() {
  const openDownload = useOpenDownload();
  return (
    <SiteShell>
      <IntroSplash />

      {/* NEW CATEGORY — now the hero */}
      <section className="relative px-6 pt-20 pb-24">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block uppercase tracking-[0.2em] text-xs text-foreground/55 mb-5">A new category of health</span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] whitespace-nowrap">
            Introducing <span className="bhi-grad-text">Facial Aesthetic Health.</span>
          </h1>
          <p className="mt-8 text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            For decades we have measured cardiovascular, metabolic and mental health. Facial aesthetic health has stayed subjective. BHI is the first metric built to change that. A structured way to measure, track and understand the health of your face over time.
          </p>
          <p className="mt-4 text-foreground/55 max-w-xl mx-auto">
            Not a beauty score. A health signal for a part of the body that has never had one.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            <button onClick={openDownload} className="bhi-btn px-7 py-3.5 text-base">
              <Smartphone className="w-4 h-4" /> Download the App
            </button>
            <Link to="/what-bhi-is" className="px-7 py-3.5 text-base rounded-full border border-foreground/15 bg-white/60 hover:bg-white transition font-medium inline-flex items-center gap-2">
              What BHI is <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7-SECOND RULE */}
      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div className="bhi-card p-10 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-gradient-to-br from-[#c9b8ff] to-[#9d8cff] opacity-30 blur-2xl" />
            <Clock className="w-10 h-10 text-[#5b4bff]" />
            <div className="mt-6 text-5xl sm:text-6xl font-bold bhi-grad-text leading-[1.05]">The 7‑Second Rule</div>
            <p className="mt-4 text-foreground/70 leading-relaxed">
              In <i>Blink</i>, Malcolm Gladwell describes how humans form remarkably accurate judgements in the first <b>seven seconds</b> of seeing a face: fatigue, vitality, mood, even health.
            </p>
            <p className="mt-4 text-foreground/70 leading-relaxed">That instinct is real. BHI makes it measurable.</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest text-[#3a4cff] font-semibold">From instinct to data</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight">Your face speaks <span className="bhi-grad-text">before you do.</span></h2>
            <p className="mt-6 text-foreground/70 text-lg leading-relaxed">
              Every BHI scan turns those first seven seconds into <b>quantified, longitudinal data</b>, so you can train your facial aesthetic health the same way you train sleep or cardio.
            </p>
            <Link to="/science" className="mt-6 inline-flex items-center gap-2 text-[#5b4bff] font-semibold hover:gap-3 transition-all">
              Read the science <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* QUICK NAV CARDS */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { to: "/what-bhi-is", title: "What BHI is", desc: "The framework: 5 domains, 40 subsystems, one personalised score." },
            { to: "/app", title: "The App", desc: "Scan, sync, snap and watch your face evolve over time." },
            { to: "/science", title: "The Science", desc: "Peer-reviewed in Cureus, indexed on PubMed, patent-pending." },
            { to: "/team", title: "The Team", desc: "The surgeons, scientists and operators building BHI." },
          ].map(({ to, title, desc }) => (
            <Link key={to} to={to} className="bhi-card p-7 group hover:-translate-y-1 transition">
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{desc}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5b4bff] group-hover:gap-2.5 transition-all">Explore <ArrowRight className="w-4 h-4" /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}


      <section className="py-24 overflow-hidden bg-white/40">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Loved by clinicians and everyday users</h2>
          <p className="mt-5 text-foreground/65 text-lg max-w-xl mx-auto">Real stories from people watching their score evolve.</p>
        </div>
        <div className="mt-14 marquee">
          <div className="marquee-track">
            {[...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="bhi-card p-7 w-[340px] shrink-0 mx-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="mt-4 text-foreground/80 leading-relaxed">"{t.quote}"</p>
                <div className="mt-5 flex items-center justify-between border-t border-foreground/5 pt-4">
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-foreground/55">{t.role}</div>
                  </div>
                  <div className="text-xs px-2.5 py-1 rounded-full bhi-grad-bg text-white font-bold">{t.score}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-24">
        <div className="max-w-3xl mx-auto text-center bhi-card p-12">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Turn living well into <span className="bhi-grad-text">looking well.</span>
          </h2>
          <p className="mt-5 text-foreground/65 text-lg">Get your first facial aesthetic health reading in under 60 seconds.</p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <button onClick={openDownload} className="bhi-btn px-7 py-3.5"><Smartphone className="w-4 h-4" /> Get the App</button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
