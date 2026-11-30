/* ==========================================================
   SITE SETTINGS — edit these
   ========================================================== */
const SITE = {
  // Set to true ONLY after Dr Milosevic confirms the microscopy images can be shown publicly.
  // If false, also leave assets/img/unpublished/ out of the GitHub repo (it's in .gitignore).
  showUnpublished: false,
  // Used for the QR code. Leave empty to use whatever address the site is opened at.
  siteUrl: "https://rachinnth.com",
};

/* ==========================================================
   Case study content (cards in the "Work" section)
   ========================================================== */
const CASES = {
  cdisc: {
    tag: "🏆 Winner · CDISC AI Innovation Challenge 2025",
    title: "From an early idea to a winning product",
    problem:
      "Clinical data has to be identified and classified against standards before anything downstream (SDTM, analysis, AI) can use it. Doing this by hand is slow, inconsistent and needs scarce experts.",
    did: [
      "Led the team from an abstract idea to a production-quality product for clinical data identification.",
      "Defined the clinical logic and success criteria, so the AI output could be judged by real domain standards.",
      "Connected clinical subject-matter expertise with engineering throughout the build.",
    ],
    impact:
      "Won the 2025 CDISC AI Innovation Challenge — recognition from the organisation that sets the industry's clinical data standards.",
    stack: ["CDISC standards", "LLM / SLM reasoning", "Python", "Clinical ontologies", "Team leadership"],
  },
  usdm: {
    tag: "Protocol digitisation",
    title: "Clinical protocol → USDM-ready JSON",
    problem:
      "Study protocols are long, unstructured documents. Every downstream system re-keys the same information. CDISC's Unified Study Definitions Model (USDM) makes protocols machine-readable, but converting them is hard.",
    did: [
      "Worked with the CDISC consortium to design a platform that turns clinical protocols into USDM-ready JSON.",
      "Mapped protocol content (objectives, endpoints, schedule of activities, eligibility) to USDM structures.",
      "Brought the clinical and pharmacological view needed to read protocols correctly, not just parse them.",
    ],
    impact:
      "Moves protocol authoring toward digital, reusable study definitions that can feed EDC build, data standards and analytics automatically.",
    stack: ["CDISC USDM", "JSON schema", "Protocol design", "Python", "NLP / LLMs"],
  },
  kg: {
    tag: "Knowledge graphs",
    title: "A multi-ontology biomedical knowledge graph",
    problem:
      "Clinical terms live in separate vocabularies — SNOMED CT for clinical findings, MedDRA for adverse events, UMLS as a meta-thesaurus. AI models that can't link them make mistakes a clinician would never make.",
    did: [
      "Designed the core biomedical knowledge graphs for a clinical AI platform.",
      "Reconciled concepts across SNOMED CT, UMLS and MedDRA into one connected layer.",
      "Applied pharmacology knowledge to resolve the tricky mappings automated tools get wrong.",
    ],
    impact:
      "Gives downstream AI and agentic systems a clinically grounded way to reason about biomedical concepts.",
    stack: ["SNOMED CT", "UMLS", "MedDRA", "LOINC", "KEGG", "DisGeNET", "Graph modelling", "Python"],
  },
  agentic: {
    tag: "Agentic AI",
    title: "Clinical logic for agentic anomaly detection",
    problem:
      "Finding anomalies in clinical trial data needs medical judgement — knowing which value, combination or timing is clinically implausible. Generic AI doesn't have that.",
    did: [
      "Designed clinical logic pipelines inside a biomedical concepts suite.",
      "That suite became a core part of the company's first agentic AI framework for data anomaly detection.",
      "Won an internal Saama hackathon (2025) with the Smart Biomedical Concepts Suite.",
    ],
    impact:
      "Made clinical reasoning a reusable building block that AI agents can call, instead of rules hard-coded for each study.",
    stack: ["Agentic frameworks", "Clinical rules", "Knowledge graphs", "LLM / SLM", "Python"],
  },
  golden: {
    tag: "LLM evaluation",
    title: "Golden datasets & clinical validation",
    problem:
      "A clinical model that is 90% right is still unsafe. Teams need trustworthy ground truth and expert review to know whether a model is actually ready.",
    did: [
      "Built golden datasets for training and testing in-house models.",
      "Validated model outputs by hand against strict clinical accuracy standards.",
      "Turned expert judgement into repeatable evaluation sets the engineering team can reuse.",
    ],
    impact:
      "Gave the team a clinically sound benchmark, so model improvements could be measured instead of assumed.",
    stack: ["LLM evaluation", "Dataset curation", "Clinical review", "MedDRA / SNOMED", "Python"],
  },
  poc: {
    tag: "Rapid prototyping",
    title: "Python prototypes before engineering",
    problem:
      "Clinical AI ideas often die in long spec documents, or get built before anyone checks they're useful.",
    did: [
      "Build working UIs and small proofs of concept quickly with Python and AI-assisted coding.",
      "Put clinical ideas in front of stakeholders early to check they're useful.",
      "Hand engineering a tested concept and clear requirements instead of an untested idea.",
    ],
    impact:
      "Significantly faster validation of clinical ideas, and less engineering effort spent on the wrong things.",
    stack: ["Python", "Rapid UI prototyping", "AI-assisted coding", "Product discovery"],
  },
};

/* ==========================================================
   Skills
   ========================================================== */
const SKILLS = {
  ai: {
    key: ["Biomedical knowledge graphs", "CDISC USDM", "Agentic AI frameworks", "LLM validation", "Golden datasets"],
    rest: ["SNOMED CT", "UMLS", "MedDRA", "LOINC mapping", "DisGeNET", "KEGG", "SLM reasoning models", "Clinical logic pipelines", "Protocol standardisation", "Python"],
  },
  comp: {
    key: ["Python", "R", "Structure-based drug design", "Molecular docking"],
    rest: ["Schrödinger suite", "ADMET analysis", "Automated logic pipelines", "ImageJ", "GraphPad Prism", "Quantitative image analysis"],
  },
  lab: {
    key: ["High-throughput screening", "iPSC-derived neurons", "Confocal & super-resolution imaging", "HPLC-MS (TOF)"],
    rest: ["Stem cell differentiation", "Primary & immortalised cell lines", "Live-cell imaging", "siRNA knockdown", "Plasmid amplification & transfection", "qPCR / PCR", "Western blot", "ELISA", "Flow cytometry", "Protein purification", "LC-MS & chromatography", "Liquid handling systems", "Hepatocyte toxicology (LDH)"],
  },
  lead: {
    key: ["Team leadership (CDISC win)", "Cross-functional delivery", "Lab management"],
    rest: ["Mentoring MSc students", "Training & SOPs", "GLP documentation", "EU-OSHA compliance", "Risk assessment", "Clinical trial validation", "Procurement & inventory (Oracle)", "Clinical Trials Operations (Johns Hopkins)"],
  },
};

/* ==========================================================
   Pathway states
   ========================================================== */
const PATHWAY = {
  healthy: {
    title: "Healthy lysosome",
    rate: 160,
    ph: "pH ≈ 4.5 · acidic",
    steps: [
      "<b>Rabconnectin 3α</b> helps hold the V-ATPase together (V1 head on the V0 ring).",
      "The V-ATPase uses ATP to <b>pump protons (H⁺)</b> into the lysosome, keeping it acidic.",
      "Acidic pH activates <b>cathepsins</b> and other enzymes that break down cellular waste.",
      "The V-ATPase also anchors the <b>Ragulator–Rag complex</b>, which recruits <b>mTORC1</b> to the lysosome surface.",
      "Active mTORC1 <b>phosphorylates TFEB</b>, keeping it in the cytosol. Lysosome-building genes stay balanced.",
    ],
  },
  ko: {
    title: "Without Rabconnectin 3α (DMXL2 knockout)",
    rate: 900,
    ph: "pH ↑ · poorly acidified",
    steps: [
      "Without Rabconnectin 3α, the V-ATPase <b>loses structural stability</b>.",
      "Proton pumping drops and the lysosome is <b>poorly acidified</b>.",
      "Cathepsins lose activity, so <b>undegraded cargo builds up</b> and the lysosome swells.",
      "The <b>Ragulator–Rag complex</b> can't bind properly, so mTORC1 is not recruited to the lysosome.",
      "TFEB is no longer phosphorylated and <b>moves into the nucleus</b>, dysregulating MIT/TFE transcription.",
    ],
  },
  baf: {
    title: "Bafilomycin A1 (experimental V-ATPase inhibitor)",
    rate: 0,
    ph: "pH ↑ · pumping blocked",
    steps: [
      "<b>Bafilomycin A1</b> binds the V0 ring of the V-ATPase.",
      "Proton pumping <b>stops</b> and lysosomal pH rises.",
      "Cathepsins become inactive and <b>cargo accumulates</b>.",
      "Used experimentally as a reference to compare against the Rabconnectin 3α loss model.",
    ],
  },
};

/* ==========================================================
   App
   ========================================================== */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches || location.search.includes("static");
  if (location.search.includes("static")) document.documentElement.classList.add("static");
  const qs = new URLSearchParams(location.search);
  if (qs.get("theme")) document.documentElement.dataset.theme = qs.get("theme");

  $("#yr").textContent = new Date().getFullYear();

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
  $("#themeBtn").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  /* ---------- Nav ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const links = $$(".nav__links a");
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("is-active", a.hash === "#" + e.target.id));
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  $$("section[id]").forEach((s) => spy.observe(s));

  /* ---------- Reveal + counters ---------- */
  const countUp = (el) => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || "";
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      const n = e.target.querySelector("[data-count]");
      if (n) countUp(n);
      io.unobserve(e.target);
    }),
    { threshold: 0.12 }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- Modals ---------- */
  let lastFocus = null;
  const openModal = (m) => {
    lastFocus = document.activeElement;
    m.hidden = false;
    document.body.style.overflow = "hidden";
    $(".modal__close", m).focus();
  };
  const closeModal = (m) => {
    m.hidden = true;
    document.body.style.overflow = "";
    lastFocus && lastFocus.focus();
  };
  $$(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(m); }));
  addEventListener("keydown", (e) => { if (e.key === "Escape") $$(".modal:not([hidden])").forEach(closeModal); });

  /* ---------- Case studies ---------- */
  const caseModal = $("#caseModal");
  $$("[data-case]").forEach((card) =>
    card.addEventListener("click", () => {
      const c = CASES[card.dataset.case];
      $("#caseBody").innerHTML = `
        <p class="eyebrow">${c.tag}</p>
        <h2 id="caseTitle">${c.title}</h2>
        <div class="case__grid">
          <div class="case__block"><h4>The problem</h4><p>${c.problem}</p></div>
          <div class="case__block"><h4>What I did</h4><ul>${c.did.map((d) => `<li>${d}</li>`).join("")}</ul></div>
          <div class="case__block"><h4>Result</h4><p>${c.impact}</p></div>
          <div class="case__block"><h4>Tools &amp; domain</h4><div class="case__stack">${c.stack.map((s) => `<span>${s}</span>`).join("")}</div></div>
        </div>`;
      openModal(caseModal);
    })
  );

  /* ---------- Skills ---------- */
  const chips = $("#chips");
  const renderSkills = (k) => {
    const s = SKILLS[k];
    chips.innerHTML = [
      ...s.key.map((x) => `<span class="chip chip--key">${x}</span>`),
      ...s.rest.map((x) => `<span class="chip">${x}</span>`),
    ].join("");
    $$(".chip", chips).forEach((c, i) => (c.style.animationDelay = i * 25 + "ms"));
  };
  $$(".stab").forEach((b) =>
    b.addEventListener("click", () => {
      $$(".stab").forEach((x) => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-selected", x === b); });
      renderSkills(b.dataset.skill);
    })
  );
  renderSkills("ai");

  /* ---------- QR ---------- */
  const qrModal = $("#qrModal");
  const siteUrl = SITE.siteUrl || (location.protocol.startsWith("http") ? location.origin + location.pathname : "");
  const loadQR = () => {
    const box = $("#qrBox");
    $("#qrUrl").textContent = siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "") || "(set SITE.siteUrl)";
    if (!siteUrl) { box.innerHTML = '<p class="muted small">QR appears once the site is online.</p>'; return; }
    const draw = () => {
      const qr = window.qrcode(0, "M");
      qr.addData(siteUrl);
      qr.make();
      box.innerHTML = qr.createSvgTag({ cellSize: 8, margin: 0, scalable: true });
    };
    if (window.qrcode) return draw();
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js";
    s.onload = draw;
    s.onerror = () => (box.innerHTML = '<p class="muted small">Couldn\'t load the QR code — check your connection.</p>');
    document.head.appendChild(s);
  };
  $("#qrBtn").addEventListener("click", () => { openModal(qrModal); loadQR(); });

  /* ---------- Image protection (deterrent) ---------- */
  document.addEventListener("contextmenu", (e) => { if (e.target.closest(".protect")) e.preventDefault(); });
  document.addEventListener("dragstart", (e) => { if (e.target.closest(".protect")) e.preventDefault(); });

  /* ---------- Unpublished microscopy ---------- */
  if (SITE.showUnpublished) {
    $("#unpub").hidden = false;
    $("#unpubGrid").innerHTML = `
      <figure class="protect"><img src="assets/img/unpublished/ipsc-neurons-day47.jpg" alt="Day 47 iPSC-derived dopaminergic neurons immunostained for MAP2, TH and Hoechst" loading="lazy" draggable="false"><div class="wm"></div>
        <figcaption>Day 47 iPSC-derived dopaminergic neurons · MAP2 (green), TH (red), Hoechst (blue) · revised StemBANCC protocol</figcaption></figure>
      <figure class="protect"><img src="assets/img/unpublished/ipsc-brightfield.jpg" alt="Brightfield image of maturing iPSC-derived neurons forming networks" loading="lazy" draggable="false"><div class="wm"></div>
        <figcaption>Maturing neuronal networks · brightfield</figcaption></figure>`;
  }

  /* ---------- Pathway animation ---------- */
  const svg = $("#psvg");
  const NS = "http://www.w3.org/2000/svg";
  const mk = (tag, attrs, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    parent && parent.appendChild(el);
    return el;
  };

  // Membrane lipids
  const lip = $("#lipids");
  for (let x = 4; x < 820; x += 12) {
    if (x > 390 && x < 486) continue; // gap for V0
    mk("circle", { cx: x, cy: 241, r: 4.2, class: "lipid" }, lip);
    mk("circle", { cx: x, cy: 261, r: 4.2, class: "lipid" }, lip);
  }

  // Undegraded cargo
  const waste = $("#waste");
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 26; i++) {
    mk("circle", { cx: 60 + rnd() * 540, cy: 300 + rnd() * 150, r: 3 + rnd() * 6, class: "waste-dot" }, waste);
  }

  // Cathepsins (little "pac" shapes)
  const cath = $("#cath");
  [[150, 330], [260, 400], [520, 360], [600, 430], [360, 440]].forEach(([x, y]) => {
    mk("path", { d: "M0 0L10-6A12 12 0 1 0 10 6Z", transform: `translate(${x} ${y})`, class: "cath-s" }, cath);
  });

  // Protons
  const pg = $("#protons");
  let state = "healthy", lastSpawn = 0, parts = [];
  const spawn = () => {
    const el = mk("circle", { r: 4, class: "proton" }, pg);
    parts.push({ el, t: 0, x0: 380 + Math.random() * 100, y0: 200 + Math.random() * 20, x2: 120 + Math.random() * 520, y2: 300 + Math.random() * 140 });
  };
  const loop = (now) => {
    const rate = PATHWAY[state].rate;
    if (rate && now - lastSpawn > rate && parts.length < 60) { spawn(); lastSpawn = now; }
    parts = parts.filter((p) => {
      p.t += 0.008;
      let x, y, o = 1;
      if (p.t < 0.35) { const k = p.t / 0.35; x = p.x0 + (430 - p.x0) * k; y = p.y0 + (250 - p.y0) * k; }
      else { const k = (p.t - 0.35) / 0.65; x = 430 + (p.x2 - 430) * k; y = 250 + (p.y2 - 250) * k; o = 1 - k * 0.8; }
      if (p.t >= 1) { p.el.remove(); return false; }
      p.el.setAttribute("cx", x); p.el.setAttribute("cy", y); p.el.setAttribute("opacity", o);
      return true;
    });
    requestAnimationFrame(loop);
  };

  const setState = (s) => {
    state = s;
    svg.classList.remove("state-healthy", "state-ko", "state-baf");
    svg.classList.add("state-" + s);
    $("#phText").textContent = PATHWAY[s].ph;
    $("#pTitle").textContent = PATHWAY[s].title;
    $("#pSteps").innerHTML = PATHWAY[s].steps.map((t, i) => `<li style="animation-delay:${i * 80}ms">${t}</li>`).join("");
    $$(".ptab").forEach((b) => { const on = b.dataset.state === s; b.classList.toggle("is-active", on); b.setAttribute("aria-selected", on); });
  };
  $$(".ptab").forEach((b) => b.addEventListener("click", () => setState(b.dataset.state)));
  setState("healthy");

  // Only animate while visible
  if (!reduceMotion) {
    let running = false;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; requestAnimationFrame(loop); }
    }).observe(svg);
  }
})();
