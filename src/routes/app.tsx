import { createFileRoute } from "@tanstack/react-router";
import { Camera, ScanFace, Heart, Sparkles, CheckCircle2, MapPin, Sun, Lock, Bell } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import type { ReactNode } from "react";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "Inside the BHI App · Scan, Track, Improve" },
      { name: "description", content: "One scan, three streams of data. See how the BHI app tracks your facial aesthetic health over time and shows you exactly what's working." },
      { property: "og:title", content: "Inside the BHI App" },
      { property: "og:description", content: "Scan your face, sync your lifestyle, snap your skincare. Watch your face evolve, week by week." },
    ],
  }),
  component: AppPage,
});

function TrendCard({ label, score, delta, points, caption }: { label: string; score: number; delta: string; points: number[]; caption: string }) {
  const w = 240, h = 110, max = 100;
  const pts = points.map((v, i) => [(i * w) / (points.length - 1), h - 10 - (v / max) * (h - 20)] as const);
  const linePath = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const areaPath = `${linePath} L${w},${h} L0,${h} Z`;
  const gid = `g-${label.replace(/\s+/g, "")}`;
  return (
    <div className="relative bhi-card p-6 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div className="text-xs uppercase tracking-wider text-foreground/50 font-semibold">{label}</div>
        <div className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">{delta}</div>
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <div className="text-4xl font-bold bhi-grad-text leading-none">{score}</div>
        <div className="text-xs text-foreground/50">/ 100</div>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#5b4bff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#5b4bff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[20, 45, 70, 95].map((y) => (
          <line key={y} x1="0" x2={w} y1={y} y2={y} stroke="#eceaff" strokeWidth="1" />
        ))}
        <path d={areaPath} fill={`url(#${gid})`} />
        <path d={linePath} fill="none" stroke="#5b4bff" strokeWidth="2.5" strokeLinecap="round" />
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.5" fill="#fff" stroke="#5b4bff" strokeWidth="2" />
        ))}
      </svg>
      <div className="mt-2 flex justify-between text-[10px] text-foreground/45 font-medium">
        <span>Jan</span><span>Mar</span><span>Jun</span><span>Sep</span>
      </div>
      <p className="mt-4 text-xs text-foreground/55 leading-relaxed">{caption}</p>
    </div>
  );
}

function AppPage() {
  const axes = ["Symmetry", "Lip Mobility", "Brow Range", "Smile Arc", "Eye Lift", "Resting Tone"];
  const vals = [82, 68, 74, 79, 62, 71];
  const cx = 110, cy = 95, r = 78;
  const point = (v: number, i: number) => {
    const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    const rr = (v / 100) * r;
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr];
  };
  const poly = vals.map((v, i) => point(v, i).join(",")).join(" ");

  const cards: { label: string; node: ReactNode }[] = [
    { label: "Morphologic Harmony trend", node: <TrendCard label="Morphologic Harmony" score={74} delta="+6" points={[55, 58, 60, 64, 68, 71, 74]} caption="Proportion, symmetry and balance steadily improving across 9 months." /> },
    {
      label: "Your Skin Profile",
      node: (
        <div className="relative bhi-card p-6 h-full flex flex-col">
          <div className="text-xs uppercase tracking-wider text-foreground/50 font-semibold">Your Skin Profile</div>
          <div className="mt-3 flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bhi-grad-bg flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-[#5b4bff]/30">67</div>
            <div>
              <div className="text-sm font-semibold">Resilient · Balanced</div>
              <div className="text-xs text-foreground/55">Fitzpatrick III · Combination</div>
            </div>
          </div>
          <div className="mt-5 space-y-2.5">
            {[["Hydration", 78, "#5b4bff"], ["Elasticity", 64, "#3a4cff"], ["Radiance", 71, "#8b7bff"], ["Evenness", 58, "#3a4cff"]].map(([l, v, c]) => (
              <div key={l as string}>
                <div className="flex justify-between text-[11px] text-foreground/65 font-medium"><span>{l}</span><span>{v}</span></div>
                <div className="mt-1 h-1.5 rounded-full bg-[#efedff] overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${v}%`, background: c as string }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-foreground/55 leading-relaxed">A living portrait of your skin biology, updated with every scan.</p>
        </div>
      ),
    },
    { label: "Skin Quality trend", node: <TrendCard label="Skin Quality" score={70} delta="+11" points={[42, 48, 55, 60, 64, 67, 70]} caption="Radiance and evenness gains driven by your retinoid + SPF routine." /> },
    {
      label: "Lifestyle Influence",
      node: (
        <div className="relative bhi-card p-6 h-full flex flex-col">
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider text-foreground/50 font-semibold">Lifestyle Influence</div>
            <div className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">+8</div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <div className="text-4xl font-bold bhi-grad-text leading-none">66</div>
            <div className="text-xs text-foreground/50">this week</div>
          </div>
          <div className="mt-4 flex items-end justify-between gap-1.5 h-[110px]">
            {[["M", 52], ["T", 60], ["W", 48], ["T", 71], ["F", 58], ["S", 74], ["S", 80]].map(([d, v], i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <div className="w-full rounded-t-md bhi-grad-bg" style={{ height: `${v}%`, opacity: 0.4 + (i / 12) }} />
                <div className="text-[10px] text-foreground/50 font-medium">{d}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-[10px]">
            {[["Sleep", "7h 42m"], ["HRV", "62 ms"], ["Stress", "Low"]].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-[#efedff] px-2 py-1.5">
                <div className="text-foreground/50">{k}</div>
                <div className="font-semibold text-foreground/80">{v}</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-foreground/55 leading-relaxed">Sleep, HRV, activity and stress feed your score every day.</p>
        </div>
      ),
    },
    {
      label: "Expression Dynamics",
      node: (
        <div className="relative bhi-card p-6 h-full flex flex-col">
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider text-foreground/50 font-semibold">Expression Dynamics</div>
            <div className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">+4</div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <div className="text-4xl font-bold bhi-grad-text leading-none">72</div>
            <div className="text-xs text-foreground/50">/ 100</div>
          </div>
          <svg viewBox="0 0 220 190" className="mt-2 w-full">
            {[0.25, 0.5, 0.75, 1].map((s) => (
              <polygon key={s} points={axes.map((_, i) => { const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2; return `${cx + Math.cos(a) * r * s},${cy + Math.sin(a) * r * s}`; }).join(" ")} fill="none" stroke="#eceaff" strokeWidth="1" />
            ))}
            <polygon points={poly} fill="#5b4bff" fillOpacity="0.18" stroke="#5b4bff" strokeWidth="2" />
            {axes.map((ax, i) => {
              const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
              const [x, y] = [cx + Math.cos(a) * (r + 14), cy + Math.sin(a) * (r + 14)];
              return <text key={ax} x={x} y={y} fontSize="8.5" fill="#6b6a86" textAnchor="middle" dominantBaseline="middle" fontWeight="600">{ax}</text>;
            })}
          </svg>
          <p className="mt-2 text-xs text-foreground/55 leading-relaxed">How your face moves, balanced across six expressive subsystems.</p>
        </div>
      ),
    },
    { label: "Regenerative Performance", node: <TrendCard label="Regenerative" score={56} delta="+9" points={[30, 33, 37, 42, 47, 52, 56]} caption="Tissue recovery markers rising as your sleep consistency improves." /> },
  ];

  return (
    <SiteShell>
      <section className="px-6 pt-20 pb-12">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-widest text-[#3a4cff] font-semibold">Inside the App</p>
          <h1 className="mt-4 text-5xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            One scan. Three streams. <span className="bhi-grad-text">Zero guesswork.</span>
          </h1>
          <p className="mt-6 text-foreground/65 text-lg">
            BHI pulls together everything that actually shapes your face and lets you watch, in real time, how your life is rewriting it.
          </p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-5">
            <div className="bhi-card p-7">
              <div className="w-12 h-12 rounded-2xl bhi-grad-bg flex items-center justify-center shadow-lg shadow-[#5b4bff]/30">
                <ScanFace className="w-6 h-6 text-white" />
              </div>
              <h3 className="mt-5 text-xl font-bold">1 · Scan your face</h3>
              <p className="mt-2 text-foreground/65 text-sm leading-relaxed">
                A 60-second smartphone scan extracts everything structural and cutaneous, proportions, symmetry, tone, radiance, wrinkles, pigmentation, pores, vascular pattern, expression dynamics.
              </p>
            </div>
            <div className="bhi-card p-7">
              <div className="w-12 h-12 rounded-2xl bhi-grad-bg flex items-center justify-center shadow-lg shadow-[#5b4bff]/30">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="mt-5 text-xl font-bold">2 · Sync your lifestyle</h3>
              <p className="mt-2 text-foreground/65 text-sm leading-relaxed">
                Auto-imports sleep, HRV, activity, stress from Apple Health & Google Fit. Nutrition, alcohol, hydration log in seconds.
              </p>
            </div>
            <div className="bhi-card p-7">
              <div className="w-12 h-12 rounded-2xl bhi-grad-bg flex items-center justify-center shadow-lg shadow-[#5b4bff]/30">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <h3 className="mt-5 text-xl font-bold">3 · Snap your skincare</h3>
              <p className="mt-2 text-foreground/65 text-sm leading-relaxed">
                Photograph the bottle. BHI reads the label, identifies actives and adds the product to your routine. Every serum and treatment becomes part of your timeline.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-3xl p-8 md:p-10 bhi-grad-bg text-white shadow-xl shadow-[#5b4bff]/30">
            <div className="grid md:grid-cols-[auto,1fr] gap-6 items-center">
              <div className="text-6xl font-bold leading-none">∞</div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">For the first time, you can actually see if it's working.</h3>
                <p className="mt-3 text-white/85 leading-relaxed">
                  Is that €120 serum doing anything? Is your new sleep schedule visible on your skin? BHI connects every input to your score and shows you, week by week, <b>how your life is shaping your face and how your face is reflecting your life.</b>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 bg-white/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Your face, <span className="bhi-grad-text">tracked over time.</span>
            </h2>
            <p className="mt-5 text-foreground/65 text-lg">
              Longitudinal trends across every domain, plus a living profile of your skin biology, updated with every scan.
            </p>
          </div>

          <div className="mt-14 -mx-6">
            <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-6 pb-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {cards.map((c, i) => (
                <div key={i} className="snap-center shrink-0 w-[78%] sm:w-[44%] lg:w-[31%] relative group">
                  <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-[#c9b8ff] to-[#9d8cff] blur-2xl opacity-20 group-hover:opacity-35 transition pointer-events-none" aria-hidden />
                  <div className="relative h-full">{c.node}</div>
                  <p className="relative mt-4 text-center text-sm text-foreground/65">{c.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-foreground/45">
              <span className="inline-block w-6 h-px bg-foreground/20" />
              swipe to explore all domains
              <span className="inline-block w-6 h-px bg-foreground/20" />
            </div>
          </div>
        </div>
      </section>


      {/* PERSONALISED REPORT */}
      <section className="px-6 py-24 bg-white/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm uppercase tracking-widest text-[#3a4cff] font-semibold">Dive into your report</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight">
              A living, <span className="bhi-grad-text">personalised report.</span>
            </h2>
            <p className="mt-5 text-foreground/65 text-lg">
              Insights that adapt to you. Notifications that nudge the right behaviour. And a direct line to the clinics that can take you further.
            </p>
          </div>

          <div className="mt-14 bhi-card p-6 sm:p-10">
            <div className="text-center">
              <div className="text-sm text-foreground/55 font-medium">Current Beauty Health Index</div>
              <div className="mt-3 flex items-baseline justify-center gap-2">
                <div className="text-7xl font-bold bhi-grad-text leading-none">87</div>
                <div className="text-2xl text-foreground/40 font-light">/ 100</div>
              </div>
              <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#5b4bff] bg-[#efe9ff] px-3 py-1 rounded-full font-semibold">
                ↗ +3 points this month
              </div>
            </div>

            <div className="mt-10 space-y-5">
              {[
                { name: "Morphologic Harmony", score: 92, delta: "+3", color: "#5b4bff" },
                { name: "Skin Quality", score: 85, delta: "+5", color: "#3a4cff" },
                { name: "Expression Dynamics", score: 88, delta: "+2", color: "#8b7bff" },
                { name: "Regenerative Performance", score: 84, delta: "-1", color: "#5b4bff" },
                { name: "Lifestyle Influence", score: 86, delta: "+4", color: "#3a4cff" },
              ].map((d) => (
                <div key={d.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground/80">{d.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold tabular-nums">{d.score}</span>
                      <span className={`text-xs font-semibold tabular-nums w-8 text-right ${d.delta.startsWith("-") ? "text-rose-500" : "text-emerald-600"}`}>{d.delta}</span>
                    </div>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-[#efedff] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${d.score}%`, background: d.color }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-bold tracking-tight">Key Insights</h3>
                <p className="text-xs text-foreground/55">AI-detected changes and patterns</p>
                <div className="mt-4 space-y-3">
                  <InsightRow icon={<CheckCircle2 className="w-4 h-4 text-emerald-600" />} title="Hydration Increase Detected" desc="Your skin hydration has improved by 12% over the past 2 weeks." />
                  <InsightRow icon={<Sparkles className="w-4 h-4 text-[#5b4bff]" />} title="Evening Routine Optimization" desc="Consider adding vitamin C serum before 10 PM for enhanced results." />
                  <InsightRow icon={<Sparkles className="w-4 h-4 text-amber-500" />} title="Glow Trending Up" desc="Radiance and tone uniformity climbing 4 weeks in a row. Whatever you're doing, keep going." />
                  <InsightRow icon={<Sun className="w-4 h-4 text-amber-500" />} title="UV Exposure Notice" desc="Sun exposure detected. Increase SPF application frequency." />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold tracking-tight">Personalized Recommendations</h3>
                <p className="text-xs text-foreground/55">Tailored to your unique profile</p>
                <div className="mt-4 relative rounded-2xl border border-dashed border-[#5b4bff]/25 bg-gradient-to-br from-[#f5f1ff] to-white p-8 flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center ring-1 ring-[#5b4bff]/15">
                    <Lock className="w-5 h-5 text-[#5b4bff]" />
                  </div>
                  <p className="mt-4 text-sm text-foreground/70 leading-relaxed max-w-xs">
                    Personalized recommendations are unlocked through our network of <b>affiliated clinics</b>.
                  </p>
                  <button className="mt-5 bhi-btn px-5 py-2.5 text-sm">
                    <MapPin className="w-4 h-4" /> Browse Affiliated Clinics
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-10 grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#0b0a18] text-white p-6 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#5b4bff]/30 blur-3xl" />
                <div className="relative">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#c9a84c] font-semibold">
                    <Bell className="w-4 h-4" /> Personalised Notifications
                  </div>
                  <h4 className="mt-3 text-xl font-bold tracking-tight">Nudges that move your score.</h4>
                  <div className="mt-5 space-y-3">
                    <NotifRow time="07:42" title="Your skin is thirsty" desc="HRV down 12% overnight. Drink 500ml before your morning scan to lift hydration by ~3 points." />
                    <NotifRow time="10:18" title="Cortisol window open" desc="Stress markers rising. Two minutes of nasal breathing now protects tonight's regenerative score." />
                    <NotifRow time="13:55" title="UV index 8 in your area" desc="It's been 4h since your SPF. Reapply now to keep this week's pigmentation streak alive." />
                    <NotifRow time="19:30" title="Retinoid night" desc="Tonight is scheduled in your routine. Skip the AHA. Pair with ceramides for max payoff." />
                    <NotifRow time="22:15" title="Wind down in 30" desc="Lights out by 22:45 unlocks your full regenerative window. Tomorrow's face starts now." />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-[#efe9ff] to-white border border-[#5b4bff]/15 p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#5b4bff] font-semibold">
                  <MapPin className="w-4 h-4" /> Affiliated Clinics
                </div>
                <h4 className="mt-3 text-xl font-bold tracking-tight">We connect you with the clinics that can actually help.</h4>
                <p className="mt-3 text-sm text-foreground/65 leading-relaxed">
                  When a treatment is the right lever, BHI matches you with vetted partner clinics in your city. Your full report is shared, so the consultation starts with data, not guesswork.
                </p>
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {["Beverly Hills", "New York", "Athens", "London", "Paris", "Sydney"].map((c) => (
                    <div key={c} className="text-[11px] text-foreground/60 bg-white rounded-lg px-2 py-1.5 text-center border border-foreground/5">{c}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


    </SiteShell>
  );
}

function InsightRow({ icon, title, desc }: { icon: ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-white border border-foreground/5 p-3.5">
      <div className="mt-0.5 shrink-0">{icon}</div>
      <div>
        <div className="text-sm font-semibold text-foreground/85">{title}</div>
        <div className="mt-0.5 text-xs text-foreground/60 leading-relaxed">{desc}</div>
      </div>
    </div>
  );
}

function NotifRow({ time, title, desc }: { time: string; title: string; desc: string }) {
  return (
    <div className="flex gap-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 p-3">
      <div className="text-[10px] text-white/45 font-mono mt-0.5 w-10 shrink-0">{time}</div>
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="mt-0.5 text-xs text-white/60 leading-relaxed">{desc}</div>
      </div>
    </div>
  );
}
