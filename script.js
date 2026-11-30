/* ==========================================================
   SITE SETTINGS
   ========================================================== */
const SITE = {
  // Set to true only after Dr Milosevic confirms the microscopy images can be shown publicly.
  showUnpublished: false,
  siteUrl: "https://rachinnth.com",
};

/* ==========================================================
   Case study dossiers
   ========================================================== */
const CASES = {
  cdisc: {
    tag: "1st Place · CDISC AI Innovation Challenge (2025 & 2026)",
    title: "Consecutive first-place wins at the CDISC AI Innovation Challenge",
    problem:
      "Clinical data identification and standards alignment sit on the critical path before SDTM mapping, protocol digitization, or downstream analytics can run. Manual curation is slow, variable across studies, and heavily dependent on scarce standards specialists.",
    did: [
      "Led cross-functional teams across consecutive 1st-place finishes in 2025 and 2026, taking clinical standards problems from early concept to production-grade tools.",
      "Grounded system architecture in CDISC Biomedical Concepts (BC), USDM structures, and controlled clinical terminologies.",
      "Defined deterministic clinical validation rules alongside rapid Python prototypes to bridge subject-matter expertise and software execution.",
    ],
    impact:
      "Recognized two years running with 1st Place by the global consortium governing clinical trial data standards.",
    stack: ["CDISC Biomedical Concepts", "USDM", "Clinical Data Identification", "LLM / SLM Reasoning", "Python"],
  },
  usdm: {
    tag: "Digital Data Flow · USDM",
    title: "Clinical Protocol to USDM-Ready JSON",
    problem:
      "Clinical trial protocols remain dense, unstructured documents whose study design, endpoints, and schedule of activities get manually re-entered across EDC, data management, and biostatistics.",
    did: [
      "Collaborated with the CDISC consortium on a platform transforming clinical protocols into machine-readable, USDM-ready JSON files.",
      "Mapped study design elements, eligibility criteria, endpoints, and biomedical concepts accurately into USDM entities.",
      "Applied pharmacological and trial operations expertise so complex clinical intent survives automated extraction.",
    ],
    impact:
      "Enables downstream study build and standards automation directly from structured digital protocol definitions.",
    stack: ["CDISC USDM", "CDISC Biomedical Concepts", "JSON Schema", "Protocol Design", "Python"],
  },
  kg: {
    tag: "Knowledge Representation",
    title: "Multi-Ontology Biomedical Knowledge Graph",
    problem:
      "Clinical concepts are fragmented across SNOMED CT, MedDRA, UMLS, LOINC, and CDISC Biomedical Concepts. AI agents without reconciled ontology relationships fail on synonymy, granularity shifts, and clinical hierarchy.",
    did: [
      "Architected foundational biomedical knowledge graphs reconciling SNOMED CT, UMLS, and MedDRA into a unified semantic layer.",
      "Resolved clinically ambiguous cross-vocabulary mappings where purely lexical matching introduces errors.",
      "Structured graph relationships to support deterministic lookup alongside downstream agentic reasoning.",
    ],
    impact:
      "Provides clinical AI applications a single, trustworthy biomedical reasoning substrate across vocabularies.",
    stack: ["SNOMED CT", "UMLS", "MedDRA", "CDISC BC", "LOINC", "DisGeNET", "KEGG", "Python"],
  },
  agentic: {
    tag: "Agentic Clinical Systems",
    title: "Clinical Logic for Agentic Data Anomaly Detection",
    problem:
      "Detecting meaningful anomalies in clinical trial data requires pharmacological and physiological context — knowing which lab trajectories, concomitant medications, and adverse events are clinically implausible together.",
    did: [
      "Designed clinical logic pipelines for the Smart Biomedical Concepts Suite (Winner, Saama Internal Hackathon 2025).",
      "Integrated those pipelines as a core pillar of Saama’s first agentic AI framework for clinical Data Anomaly Detection.",
      "Paired structured biomedical concept relationships with constrained model reasoning.",
    ],
    impact:
      "Turned reusable clinical domain logic into modular building blocks callable by autonomous review agents.",
    stack: ["Agentic AI Frameworks", "CDISC Biomedical Concepts", "Clinical Logic", "LLM / SLM", "Python"],
  },
  golden: {
    tag: "Model Evaluation & Governance",
    title: "Golden Datasets & Clinical LLM Validation",
    problem:
      "Off-the-shelf language model benchmarks do not measure regulatory-grade clinical accuracy; small hallucination rates quickly erode trust with clinical data managers and medical monitors.",
    did: [
      "Curated gold-standard clinical datasets for training and benchmarking in-house LLMs and SLMs.",
      "Performed rigorous manual domain validation of model outputs against clinical and terminology standards.",
      "Converted recurring failure modes into structured acceptance tests for engineering iterations.",
    ],
    impact:
      "Established clear, measurable clinical accuracy gates prior to production deployment.",
    stack: ["Golden Datasets", "LLM / SLM Validation", "MedDRA & SNOMED CT", "Clinical QA", "Python"],
  },
  poc: {
    tag: "0 → 1 Product Discovery",
    title: "Rapid Python Prototyping Before Engineering",
    problem:
      "Written requirement documents rarely capture the subtleties of clinical workflows, causing expensive rework once full engineering teams begin building.",
    did: [
      "Build functional Python interfaces and interactive mini-POCs early in discovery.",
      "Validate clinical workflows live with domain stakeholders before committing engineering sprints.",
      "Deliver tested reference implementations alongside clear technical and clinical specifications.",
    ],
    impact:
      "Substantially compresses discovery-to-engineering cycles and de-risks new clinical product bets.",
    stack: ["Python", "Rapid UI Prototyping", "Product Discovery", "Clinical Workflow Design"],
  },
};

/* ==========================================================
   Capabilities
   ========================================================== */
const SKILLS = {
  ai: {
    key: ["CDISC USDM", "CDISC Biomedical Concepts (BC)", "Biomedical Knowledge Graphs", "Agentic AI Frameworks", "LLM / SLM Clinical Validation", "Golden Dataset Curation"],
    rest: ["SNOMED CT", "UMLS", "MedDRA", "LOINC Mapping", "DisGeNET", "KEGG", "Clinical Logic Pipelines", "Digital Data Flow (DDF)", "Python"],
  },
  comp: {
    key: ["Python", "R", "Structure-Based Drug Design", "Molecular Docking"],
    rest: ["Schrödinger Suite", "ADMET Analysis", "Automated Logic Pipelines", "Rapid UI Prototyping", "ImageJ", "GraphPad Prism"],
  },
  lab: {
    key: ["High-Throughput Screening (HTS)", "iPSC-Derived Human Dopaminergic Neurons", "Confocal & Super-Resolution Microscopy", "HPLC-MS (TOF)"],
    rest: ["Stem Cell Differentiation", "Primary & Immortalised Cell Lines", "Live-Cell Imaging", "siRNA Knockdown", "Plasmid Amplification & Transfection", "qPCR / PCR", "Western Blot", "ELISA", "Flow Cytometry", "LC-MS & Chromatography", "Liquid Handling Systems", "Hepatocyte Toxicology (LDH)"],
  },
  lead: {
    key: ["0 → 1 Clinical Product Leadership", "2× CDISC Challenge Team Lead", "Research Laboratory Management"],
    rest: ["Cross-Functional SME Bridging", "GLP Documentation", "EU-OSHA Compliance", "Clinical Trial Validation", "Oracle Procurement & Operations", "MSc Supervision & Mentorship", "Clinical Trials Operations (Johns Hopkins)"],
  },
};

/* ==========================================================
   Oxford Pathway States
   ========================================================== */
const PATHWAY = {
  healthy: {
    title: "Wild-type lysosome",
    rate: 160,
    ph: "pH ≈ 4.5 · acidic",
    steps: [
      "<b>Rabconnectin 3α (DMXL2)</b> stabilises assembly of the V1 catalytic head onto the membrane-embedded V0 ring.",
      "Intact V-ATPase hydrolyses ATP to <b>pump protons (H⁺)</b> into the lysosomal lumen, maintaining pH ≈ 4.5.",
      "Acidic lumenal pH sustains <b>cathepsin</b> and hydrolase activity for autophagic cargo clearance.",
      "V-ATPase engages the <b>Ragulator–Rag complex</b>, recruiting <b>mTORC1</b> to the lysosomal membrane.",
      "Active mTORC1 <b>phosphorylates TFEB</b>, retaining it in the cytosol under nutrient-replete homeostasis.",
    ],
  },
  ko: {
    title: "Rabconnectin 3α loss (DMXL2 knockout)",
    rate: 900,
    ph: "pH ↑ · impaired acidification",
    steps: [
      "Loss of Rabconnectin 3α compromises <b>V-ATPase structural stability</b>.",
      "Proton translocation falls, leaving the lysosomal lumen <b>poorly acidified</b>.",
      "Cathepsin maturation and hydrolytic activity drop, causing <b>undegraded cargo buildup</b> and lysosomal swelling.",
      "Impaired <b>Ragulator–Rag</b> docking disrupts mTORC1 recruitment to the lysosomal surface.",
      "Dephosphorylated <b>TFEB translocates to the nucleus</b>, dysregulating MIT/TFE transcriptional programmes.",
    ],
  },
  baf: {
    title: "Bafilomycin A1 (V-ATPase V0 inhibitor)",
    rate: 0,
    ph: "pH ↑ · proton pump blocked",
    steps: [
      "<b>Bafilomycin A1</b> binds the V0 c-ring subunit directly.",
      "Proton translocation across the lysosomal membrane <b>halts completely</b>.",
      "Lumenal pH rises rapidly, inactivating acid hydrolases and arresting autophagic flux.",
      "Used alongside DMXL2 knockout MEFs to dissect structural vs. catalytic V-ATPase effects.",
    ],
  },
};

/* ==========================================================
   App Runtime
   ========================================================== */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  $("#yr").textContent = new Date().getFullYear();

  /* ---------- Theme (Light default, Evening Ink optional) ---------- */
  const root = document.documentElement;
  const qs = new URLSearchParams(location.search);
  const saved = qs.get("theme") || localStorage.getItem("rr_theme");
  if (saved === "dark" || saved === "light") root.dataset.theme = saved;

  $("#themeBtn").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("rr_theme", root.dataset.theme);
  });

  /* ---------- Active section spy ---------- */
  const links = $$(".nav__links a");
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.toggle("is-active", a.hash === "#" + e.target.id));
      }
    }),
    { rootMargin: "-40% 0px -52% 0px" }
  );
  $$("section[id]").forEach((s) => spy.observe(s));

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
  $$(".modal").forEach((m) =>
    m.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) closeModal(m);
    })
  );
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") $$(".modal:not([hidden])").forEach(closeModal);
  });

  /* ---------- Case study drawers ---------- */
  const caseModal = $("#caseModal");
  $$("[data-case]").forEach((card) =>
    card.addEventListener("click", () => {
      const c = CASES[card.dataset.case];
      $("#caseBody").innerHTML = `
        <span class="laurel-badge">${c.tag}</span>
        <h2 id="caseTitle">${c.title}</h2>
        <div class="case__grid">
          <div class="case__block"><h4>Clinical &amp; architectural challenge</h4><p>${c.problem}</p></div>
          <div class="case__block"><h4>Contribution</h4><ul>${c.did.map((d) => `<li>${d}</li>`).join("")}</ul></div>
          <div class="case__block"><h4>Outcome</h4><p>${c.impact}</p></div>
          <div class="case__block"><h4>Standards &amp; stack</h4><div class="case__stack">${c.stack.map((s) => `<span>${s}</span>`).join("")}</div></div>
        </div>`;
      openModal(caseModal);
    })
  );

  /* ---------- Capabilities filter ---------- */
  const chips = $("#chips");
  const renderSkills = (k) => {
    const s = SKILLS[k];
    chips.innerHTML = [
      ...s.key.map((x) => `<span class="chip chip--key">${x}</span>`),
      ...s.rest.map((x) => `<span class="chip">${x}</span>`),
    ].join("");
  };
  $$(".stab").forEach((b) =>
    b.addEventListener("click", () => {
      $$(".stab").forEach((x) => {
        const active = x === b;
        x.classList.toggle("is-active", active);
        x.setAttribute("aria-selected", active);
      });
      renderSkills(b.dataset.skill);
    })
  );
  renderSkills("ai");

  /* ---------- QR Code ---------- */
  const qrModal = $("#qrModal");
  const siteUrl = SITE.siteUrl || (location.protocol.startsWith("http") ? location.origin + location.pathname : "");
  const loadQR = () => {
    const box = $("#qrBox");
    $("#qrUrl").textContent = siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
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
    s.onerror = () => (box.innerHTML = '<p class="muted small">Unable to load QR offline.</p>');
    document.head.appendChild(s);
  };
  $("#qrBtn").addEventListener("click", () => {
    openModal(qrModal);
    loadQR();
  });

  /* ---------- Image deterrent ---------- */
  document.addEventListener("contextmenu", (e) => { if (e.target.closest(".protect")) e.preventDefault(); });
  document.addEventListener("dragstart", (e) => { if (e.target.closest(".protect")) e.preventDefault(); });

  if (SITE.showUnpublished) {
    $("#unpub").hidden = false;
    $("#unpubGrid").innerHTML = `
      <figure class="protect"><img src="assets/img/unpublished/ipsc-neurons-day47.jpg" alt="Day 47 iPSC-derived dopaminergic neurons immunostained for MAP2, TH and Hoechst" loading="lazy" draggable="false"><div class="wm"></div>
        <figcaption>Day 47 iPSC-derived dopaminergic neurons · MAP2 (green), TH (red), Hoechst (blue) · revised StemBANCC protocol</figcaption></figure>
      <figure class="protect"><img src="assets/img/unpublished/ipsc-brightfield.jpg" alt="Brightfield image of maturing iPSC-derived neuronal networks" loading="lazy" draggable="false"><div class="wm"></div>
        <figcaption>Maturing human dopaminergic neuronal networks · brightfield</figcaption></figure>`;
  }

  /* ---------- Oxford Pathway SVG Animation ---------- */
  const svg = $("#psvg");
  const NS = "http://www.w3.org/2000/svg";
  const mk = (tag, attrs, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    parent && parent.appendChild(el);
    return el;
  };

  const lip = $("#lipids");
  for (let x = 6; x < 820; x += 13) {
    if (x > 390 && x < 486) continue;
    mk("circle", { cx: x, cy: 241, r: 4, class: "lipid" }, lip);
    mk("circle", { cx: x, cy: 261, r: 4, class: "lipid" }, lip);
  }

  const waste = $("#waste");
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 24; i++) {
    mk("circle", { cx: 60 + rnd() * 540, cy: 300 + rnd() * 145, r: 3 + rnd() * 5.5, class: "waste-dot" }, waste);
  }

  const cath = $("#cath");
  [[150, 330], [260, 400], [520, 360], [600, 430], [360, 440]].forEach(([x, y]) => {
    mk("path", { d: "M0 0L10-6A12 12 0 1 0 10 6Z", transform: `translate(${x} ${y})`, class: "cath-s" }, cath);
  });

  const pg = $("#protons");
  let state = "healthy", lastSpawn = 0, parts = [];
  const spawn = () => {
    const el = mk("circle", { r: 3.8, class: "proton" }, pg);
    parts.push({
      el,
      t: 0,
      x0: 382 + Math.random() * 96,
      y0: 198 + Math.random() * 20,
      x2: 120 + Math.random() * 500,
      y2: 300 + Math.random() * 140,
    });
  };
  const loop = (now) => {
    const rate = PATHWAY[state].rate;
    if (rate && now - lastSpawn > rate && parts.length < 55) {
      spawn();
      lastSpawn = now;
    }
    parts = parts.filter((p) => {
      p.t += 0.008;
      let x, y, o = 1;
      if (p.t < 0.35) {
        const k = p.t / 0.35;
        x = p.x0 + (430 - p.x0) * k;
        y = p.y0 + (250 - p.y0) * k;
      } else {
        const k = (p.t - 0.35) / 0.65;
        x = 430 + (p.x2 - 430) * k;
        y = 250 + (p.y2 - 250) * k;
        o = 1 - k * 0.8;
      }
      if (p.t >= 1) { p.el.remove(); return false; }
      p.el.setAttribute("cx", x);
      p.el.setAttribute("cy", y);
      p.el.setAttribute("opacity", o);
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
    $("#pSteps").innerHTML = PATHWAY[s].steps.map((t) => `<li>${t}</li>`).join("");
    $$(".ptab").forEach((b) => {
      const on = b.dataset.state === s;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
    });
  };
  $$(".ptab").forEach((b) => b.addEventListener("click", () => setState(b.dataset.state)));
  setState("healthy");

  if (!reduceMotion) {
    let running = false;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        requestAnimationFrame(loop);
      }
    }).observe(svg);
  }
})();
