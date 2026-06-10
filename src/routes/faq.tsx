import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, useOpenDownload } from "@/components/SiteShell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Smartphone } from "lucide-react";

const faqs = [
  {
    q: "What exactly is the Beauty Health Index?",
    a: "The Beauty Health Index (BHI) is a composite score that quantifies objective markers of facial aesthetic health. It combines several independent sub scores covering skin quality, morphologic balance, symmetry, periorbital signals as well as lower face contour into a single, comparable number that you can track over time. BHI is a measurement tool. It is not a beauty ranking. It is not a verdict on your appearance.",
  },
  {
    q: "Is my photo or face scan stored anywhere?",
    a: "No. Every face scan is processed locally on your device. The underlying image, the depth map as well as the video frames never leave your phone. We only keep the resulting numerical scores so we can show you your trend over time. There is no cloud copy of your face to leak, sell or train models on.",
  },
  {
    q: "Is BHI a medical device or medical advice?",
    a: "No. BHI is an informational wellness product. It is not a medical device under EU Regulation 2017/745 (MDR), US FDA rules or any equivalent framework. The score does not diagnose conditions. It is not a substitute for an in person evaluation by a qualified dermatologist, plastic surgeon or other physician. For any actual health concern, talk to a professional.",
  },
  {
    q: "How accurate is the score?",
    a: "Each sub metric is calibrated against a peer reviewed dataset of facial morphology, skin biology as well as expert ratings from board certified plastic surgeons or dermatologists. Test retest variability is published on the Science page so you can see exactly how much noise to expect between scans. We focus on objective signals (geometry, texture, pigment distribution) rather than subjective opinion.",
  },
  {
    q: "How do I get the most reliable scan?",
    a: "Use soft, even daylight. Avoid harsh side lighting, direct sun or coloured indoor bulbs. Remove glasses. Push hair off the forehead. Take off heavy makeup if you want a measurement of your actual skin. Hold the phone at eye level about an arm’s length away. The app walks you through each step. A complete scan takes under sixty seconds.",
  },
  {
    q: "How often should I scan myself?",
    a: "For trend tracking, once a week is plenty. Daily scans mostly capture noise (sleep, hydration, lighting variation) rather than real change. Scanning at the same time of day under similar lighting gives the cleanest signal. If you are trialling a new routine or treatment, lock in a fixed cadence (for example every Sunday morning) so the comparison is honest.",
  },
  {
    q: "Why does my score change day to day?",
    a: "Short term swings are normal. Sleep, hydration, alcohol, salt, stress, your menstrual cycle as well as lighting all influence skin appearance or facial fluid distribution. That is why BHI is built around trends rather than single readings. The seven day or thirty day moving average is the number that actually matters.",
  },
  {
    q: "Can I compare my score with someone else?",
    a: "We strongly recommend you do not. BHI is built to track change in one face over time, not to rank faces against each other. Two people can have very different baselines for reasons that have nothing to do with health (bone structure, ethnicity, age). Compare yourself with yourself.",
  },
  {
    q: "Does BHI work across different skin tones, ages or genders?",
    a: "Yes. The underlying models are trained on a diverse dataset covering a wide range of skin tones, ages from eighteen upward as well as both male or female facial morphology. Sub scores are normalised against age appropriate reference ranges so a healthy seventy year old can score well without being compared to a twenty year old.",
  },
  {
    q: "Which devices are supported?",
    a: "BHI runs on modern iOS or Android phones. A TrueDepth capable iPhone (iPhone X or later) gives the highest fidelity geometry data. Recent Android flagships with a good front camera also produce reliable scores. Older devices may work in a reduced mode that skips depth based sub scores.",
  },
  {
    q: "What does BHI cost?",
    a: "The core score is free. Advanced longitudinal reports, treatment effect analysis, exportable PDFs as well as professional integrations will be offered as part of an optional paid plan. We will never put your basic score behind a paywall.",
  },
  {
    q: "Can I share my results with my dermatologist or clinic?",
    a: "Yes, but only when you initiate it. You can generate a shareable report or grant a specific clinic time limited access. Once a clinic receives the report they act as an independent data controller. You can revoke their access at any time from the app.",
  },
  {
    q: "Will BHI use my data to train AI models?",
    a: "Only if you actively opt in, only on anonymised aggregated data as well as never on raw facial images. The opt in is granular. You can withdraw at any time without losing access to the core product. Re identifying anonymised research data is explicitly prohibited.",
  },
  {
    q: "How do I delete my account and my data?",
    a: "Open the app, go to Settings then Account then Delete account. Your account, your historical scores as well as any linked metadata are erased within thirty days, subject to any minimum retention we are legally required to keep (for example billing records). You can also email info@beautyhealthindex.com to request deletion.",
  },
  {
    q: "Is BHI safe for teenagers?",
    a: "No. BHI is for adults eighteen or older. We do not knowingly collect data from minors. Any account found to belong to someone under eighteen is suspended or deleted.",
  },
  {
    q: "I think my score is wrong. What should I do?",
    a: "First, retake the scan in better lighting with a clean face at eye level. If the score still feels off, send us the scan ID (no image is attached, just the identifier) at info@beautyhealthindex.com so the team can investigate the specific measurement.",
  },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ · BHI — Beauty Health Index" },
      { name: "description", content: "Common questions about BHI: privacy, accuracy, what the score means and how to get the best scan." },
      { property: "og:title", content: "BHI · Frequently Asked Questions" },
      { property: "og:description", content: "Common questions about BHI: privacy, accuracy, what the score means and how to get the best scan." },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FAQPage,
});

function FAQPage() {
  const openDownload = useOpenDownload();
  return (
    <SiteShell>
      <section className="px-6 pt-20 pb-16 max-w-3xl mx-auto">
        <p className="uppercase tracking-[0.18em] text-xs text-foreground/55 text-center">FAQ</p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-center">
          Questions, answered.
        </h1>
        <p className="mt-4 text-center text-foreground/65 max-w-xl mx-auto">
          Everything you might want to know about your score, your privacy and how BHI actually works.
        </p>
      </section>

      <section className="px-6 pb-24 max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="bg-white/70 backdrop-blur rounded-2xl border border-foreground/10 px-6 divide-y divide-foreground/10">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-b-0">
              <AccordionTrigger className="text-left text-base font-semibold py-5 hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-foreground/70 leading-relaxed pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 text-center">
          <p className="text-foreground/60 text-sm mb-4">Still curious? Try it for yourself.</p>
          <button onClick={openDownload} className="bhi-btn px-7 py-3.5">
            <Smartphone className="w-4 h-4" /> Get the App
          </button>
        </div>
      </section>
    </SiteShell>
  );
}
