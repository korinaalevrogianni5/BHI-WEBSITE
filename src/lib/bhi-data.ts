export type Sub = { name: string; desc: string };
export type Domain = { name: string; tag: string; desc: string; subs: Sub[] };

export const domains: Domain[] = [
  {
    name: "Morphologic Harmony",
    tag: "Structure",
    desc: "Proportional and structural determinants of facial balance, anthropometric architecture validated across craniofacial science.",
    subs: [
      { name: "Facial Thirds & Fifths", desc: "Classical anthropometric division of the face into proportional horizontal thirds and vertical fifths, foundational to perceived balance." },
      { name: "Golden Ratio Index", desc: "Quantifies how closely major facial dimensions approximate φ ≈ 1.618, complementing neoclassical canons and the Marquardt mask." },
      { name: "Bilateral Symmetry", desc: "3D landmark deviation across endocanthion, alare, cheilion, zygion, gonion, menton, reflects developmental stability and biological fitness." },
      { name: "Periorbital Proportion Index", desc: "Intercanthal, interpupillary, palpebral fissure height, canthal tilt and MRD1/MRD2, central to perceived youth and attentiveness." },
      { name: "Nasal Morphology & Projection", desc: "Nasal length, width, nasofrontal & nasolabial angles, columellar relationships, drives midfacial balance." },
      { name: "Zygomatic Projection Index", desc: "Bizygomatic width and malar apex position; midface flattening with age alters light/shadow patterns." },
      { name: "Lip Morphology & Projection", desc: "Upper-to-lower lip ratio, vermillion morphology, philtral distance and profile projection to aesthetic lines." },
      { name: "Ear–Nose Ratio Harmony", desc: "Classical proportional balance between ear and nose dimensions, especially in lateral profile analysis." },
      { name: "Jaw–Neck Definition Index", desc: "Mandibular width, gonial angle, ramus height, cervicomental angle, CBCT-validated jawline structure." },
    ],
  },
  {
    name: "Skin Quality",
    tag: "Surface",
    desc: "Optical, mechanical and barrier-associated traits, the visible biology of your skin.",
    subs: [
      { name: "Tone Uniformity", desc: "Chromatic homogeneity measured via colorimetry, uneven tone is one of the strongest predictors of perceived age." },
      { name: "Radiance (Luminance)", desc: "How uniformly the skin scatters light. Depends on hydration, microtexture, collagen and perfusion, the biology of 'glow'." },
      { name: "Elasticity & Firmness", desc: "Cutometer-validated R2 / R7 mechanical responsiveness, governed by collagen, elastin and matrix integrity." },
      { name: "Wrinkle Depth", desc: "High-resolution profilometry of depth, density and topographic distribution of static and dynamic lines." },
      { name: "Pigmentation Balance", desc: "Melanin distribution uniformity, irregular pigmentation reflects cumulative UV and inflammatory history." },
      { name: "Redness & Vascular Reactivity", desc: "Erythema indices via reflectance imaging, reveal inflammation, barrier disruption and vascular hyperreactivity." },
      { name: "Pore Density & Microtexture", desc: "AI-quantified pore prevalence and surface smoothness across phototypes and lighting conditions." },
      { name: "Hydration", desc: "Stratum corneum water content, central pillar of barrier function, radiance and tactile softness." },
      { name: "Sebum Regulation", desc: "Lipid output that governs barrier integrity, microbial defence and surface optics." },
      { name: "Hair Appearance", desc: "Density, shaft diameter, pigmentation and surface, a visual modifier of perceived age, vitality and overall aesthetics." },
    ],
  },
  {
    name: "Expression Dynamics",
    tag: "Movement",
    desc: "How your facial musculature behaves in motion, the functional, emotional, neuromuscular signal.",
    subs: [
      { name: "Smile Symmetry", desc: "Commissure displacement ratios and left–right excursion mapping, reflects zygomaticus function and emotional well-being." },
      { name: "Eye Openness", desc: "Blink amplitude, palpebral fissure changes, dynamic MRD1, markers of alertness and periorbital vitality." },
      { name: "Lip Mobility", desc: "Range and synchronicity of the orbicularis oris and mimetic muscles via displacement and curvature mapping." },
      { name: "Brow Coordination", desc: "Frontalis, corrugator and procerus activation timing, natural co-activation versus dissociated patterns." },
      { name: "Upper–Lower Facial Synchrony", desc: "Whether top and bottom halves move cohesively, desynchrony signals fatigue or expression masking." },
      { name: "Emotional Authenticity", desc: "Periocular involvement during smiles, the validated marker that separates genuine from posed expression." },
      { name: "Micro-Fatigue Indicators", desc: "Decreased blink amplitude, slower commissure rise, attenuated response vigor, early signs of neuromuscular exhaustion." },
    ],
  },
  {
    name: "Regenerative Performance",
    tag: "Biology",
    desc: "The deeper physiology, microcirculation, collagen dynamics and cellular renewal beneath the surface.",
    subs: [
      { name: "Vascular Pattern Variance", desc: "Organisation, density and adaptability of superficial microcirculation via capillaroscopy and laser Doppler." },
      { name: "Microcirculation Efficiency", desc: "Oxygen and nutrient delivery to dermis and epidermis, supports fibroblasts, antioxidants and matrix remodelling." },
      { name: "Collagen Vitality", desc: "Collagen I/III architecture, fragmentation and orientation, degraded by UV-induced metalloproteinases." },
      { name: "Cellular Glow Ratio", desc: "Epidermal turnover and mitochondrial ATP output, links cellular energy to surface reflectance and brightness." },
    ],
  },
  {
    name: "Lifestyle Influence",
    tag: "Behaviour",
    desc: "The modifiable behaviours, slow-moving but powerful determinants of long-term facial aging.",
    subs: [
      { name: "Sleep Consistency", desc: "Regulates circadian DNA repair, barrier restoration, hydration rhythms and inflammatory homeostasis." },
      { name: "Stress (Cortisol)", desc: "Chronic load alters microvascular behaviour, increases oxidative damage and impairs collagen synthesis." },
      { name: "Physical Activity", desc: "Drives microcirculation, mitochondrial efficiency, antioxidant capacity and epidermal turnover." },
      { name: "Nutrition & Glycation Load", desc: "High dietary sugar produces AGEs, reducing dermal elasticity and causing stiffness and yellowing." },
      { name: "Alcohol & Caffeine", desc: "Modulate hydration, vascular tone and inflammatory behaviour, alcohol increases oxidative burden and barrier instability." },
      { name: "UV Exposure", desc: "Responsible for ~80% of visible facial aging, breaks down collagen, drives dyspigmentation and barrier disruption." },
      { name: "Skincare Routine Adherence", desc: "Photoprotection, antioxidants, humectants and retinoids, improve elasticity and pigmentation uniformity." },
      { name: "Treatment History", desc: "Cumulative impact of fillers, neuromodulators, lasers and energy devices on long-term tissue biology." },
      { name: "Smoking Status", desc: "Vasoconstriction, impaired fibroblast function and accelerated collagen/elastin degradation." },
      { name: "Hormonal Cycle", desc: "Cyclic estrogen/progesterone influence on hydration, sebum, perfusion, inflammation and glow." },
    ],
  },
];

export const testimonials = [
  { name: "Sofia M.", role: "Patient", quote: "For the first time my skincare feels measurable. My BHI moved from 58 to 71 in three months, I could see exactly which habits did it.", score: "+13" },
  { name: "Dr. Andrea L.", role: "Aesthetic Practitioner", quote: "BHI gives my consultations a scientific spine. Patients finally understand their results because they have a number.", score: "Pro" },
  { name: "Marcus T.", role: "Wellness Coach", quote: "Sleep, hydration, sunlight, I knew they mattered. BHI showed my clients the proof on their own faces.", score: "+9" },
  { name: "Elena R.", role: "Daily user", quote: "Like a Whoop or Oura, but for your face. I'm hooked on watching my regenerative score climb each week.", score: "+17" },
  { name: "Yusuf K.", role: "Longevity enthusiast", quote: "Finally a facial aesthetic health metric that isn't a filter or a fantasy. Peer-reviewed, transparent, actionable.", score: "+11" },
  { name: "Priya S.", role: "Skincare founder", quote: "BHI changed how I formulate. Real biomarkers, not guesswork. This is the future of the industry.", score: "Pro" },
];
