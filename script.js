/* ==========================================================
   SITE SETTINGS
   ========================================================== */
const SITE = {
  siteUrl: "https://rachinnth.com",
};

/* ==========================================================
   Confocal Microscopy Plates (University of Oxford)
   ========================================================== */
const PLATES = {
  fig1: {
    tag: "Figure 1 · Fixed immunohistochemistry",
    title: "iPSC-derived human dopaminergic neurons",
    src: "assets/img/microscopy/fig1-ipsc-dopaminergic-neurons.jpg",
    alt: "iPSC-derived human dopaminergic neurons stained for MAP2 in green, tyrosine hydroxylase in far-red, and Hoechst nuclear stain in blue",
    channels: ["488 nm · MAP2 (Green)", "640 nm · Tyrosine Hydroxylase (Far-Red)", "355 nm · Hoechst / DAPI"],
    caption:
      "Human iPSC-derived dopaminergic neurons stained for dendritic marker MAP2 (green) and tyrosine hydroxylase (TH, far-red) alongside nuclear counterstain. Fixed immunohistochemistry performed using complementary mouse and rat primary antibodies.",
  },
  fig2: {
    tag: "Figure 2 · Live spinning-disk confocal",
    title: "Lysosomal & autophagosomal morphology (LAMP1-EGFP / LC3-mRFP)",
    src: "assets/img/microscopy/fig2-lamp1-lc3-autophagy.jpg",
    alt: "Side-by-side live spinning-disk confocal micrographs of disease-model MEFs transfected with LAMP1-EGFP and LC3-mRFP with Hoechst nuclear stain",
    channels: ["488 nm · LAMP1-EGFP", "532 nm · LC3-mRFP", "355 nm · Hoechst"],
    caption:
      "Disease-model MEFs exhibiting dysfunctional lysosomal and autophagosomal morphology and physiology, co-transfected with LAMP1-EGFP and LC3-mRFP and counterstained with Hoechst for live spinning-disk confocal imaging.",
  },
  fig3: {
    tag: "Figure 3 · Live spinning-disk confocal",
    title: "Active lysosomal cathepsins (Magic Red / Cresyl Violet)",
    src: "assets/img/microscopy/fig3-magic-red-cathepsins.jpg",
    alt: "Side-by-side live spinning-disk confocal micrographs of disease-model MEFs stained with Magic Red Cresyl Violet for active cathepsins and Hoechst",
    channels: ["532 nm · Cresyl Violet (Magic Red)", "355 nm · Hoechst"],
    caption:
      "Disease-model MEFs stained with Magic Red substrate (Cresyl Violet) to read out active lysosomal cathepsin proteolysis alongside Hoechst nuclear counterstain under live spinning-disk confocal microscopy.",
  },
  fig4: {
    tag: "Figure 4 · Live spinning-disk confocal",
    title: "TFEB nuclear vs. cytosolic localisation (TFEB-EGFP)",
    src: "assets/img/microscopy/fig4-tfeb-egfp-translocation.jpg",
    alt: "Side-by-side live spinning-disk confocal micrographs of disease-model MEFs transfected with TFEB-EGFP showing nuclear translocation on the left and cytosolic localisation on the right",
    channels: ["488 nm · TFEB-EGFP", "355 nm · Hoechst"],
    caption:
      "Disease-model MEFs transfected with TFEB-EGFP and counterstained with Hoechst, contrasting nuclear TFEB translocation (left) with cytosolic retention (right) under live spinning-disk confocal microscopy.",
  },
  fig5: {
    tag: "Figure 5 · Live spinning-disk confocal",
    title: "Mitochondrial network morphology (Mito-mCherry)",
    src: "assets/img/microscopy/fig5-mito-mcherry-network.jpg",
    alt: "Side-by-side live spinning-disk confocal micrographs of disease-model MEFs transfected with Mito-mCherry showing mitochondrial network morphology",
    channels: ["532 nm · Mito-mCherry (mRFP)"],
    caption:
      "Disease-model MEFs transfected with mitochondrial surface marker Mito-mCherry and imaged live by spinning-disk confocal microscopy to resolve tubular and perinuclear mitochondrial architecture.",
  },
};

/* ==========================================================
   Case study dossiers
   ========================================================== */
const CASES = {
  cdisc: {
    tag: "1st place · CDISC AI Innovation Challenge (2025 & 2026)",
    title: "Consecutive first-place wins at the CDISC AI Innovation Challenge",
    problem:
      "Clinical data has to be identified and aligned to standards before anything downstream can use it. Doing that by hand is slow, varies between studies and relies on scarce standards specialists.",
    did: [
      "Led the team across first-place finishes in 2025 and 2026, taking ideas from concept to working, production-quality tools.",
      "Grounded the design in CDISC Biomedical Concepts, USDM and controlled clinical terminologies.",
      "Defined the clinical validation logic and built Python prototypes so subject-matter expertise and engineering moved together.",
    ],
    impact:
      "Recognised with first place two years running by the organisation that sets clinical data standards.",
    stack: ["CDISC Biomedical Concepts", "USDM", "Clinical data identification", "LLM / SLM reasoning", "Python"],
  },
  pipeline: {
    tag: "Flagship system · Protocol digitisation",
    title: "Protocol Intelligence Platform: a 67-agent USDM v4.0 pipeline",
    problem:
      "A protocol runs to 80–300 pages, and the same fact (an ECG at week 1 and week 13, say) is re-entered by different people into EDC, data management and risk-monitoring tools, taking weeks per study. USDM defines the target representation but not how to author it from natural-language text.",
    did: [
      "Grounded the design in an empirical study of 82 oncology protocols: 8,999 table-of-contents entries, 3,197 extracted tables and 72 schedule-of-activities tables.",
      "Found that a table with at least four columns, a merged-cell ratio above zero and a schedule-of-activities caption identifies the schedule with over 95% precision, and built extraction around that.",
      "Organised the work into six tiers of 67 agents sharing one knowledge graph, with one human validation gate and an amendment tier that only runs when a protocol changes.",
      "Validated against a fully constructed USDM v4.0 reference for a Phase III study, with a second reference to catch pipeline over-tuning.",
    ],
    impact:
      "One protocol PDF yields five artefacts in parallel: a validated USDM v4.0 JSON, a Biomedical Concept library with SDTM dataset specializations, an ODM-XML CRF specification, a risk-based quality management indicator document and a data quality scenario specification.",
    stack: ["USDM v4.0", "Multi-agent orchestration", "Knowledge graph", "ODM-XML", "SDTM", "RBQM", "Python"],
  },
  sadm: {
    tag: "Flagship system · Statistical analysis plans",
    title: "SADM: statistical analysis plans as machine-readable data",
    problem:
      "Statistical analysis plans are almost always narrative PDFs or Word files. Their statistical intent cannot be validated automatically, reused across studies or reviewed with tooling.",
    did: [
      "Designed a schema, version 9.0, that extends USDM v4.0 through its extension mechanism to cover the content a SAP encodes under ICH E9 and E9(R1).",
      "Followed USDM's knowledge-graph pattern: every class a node, every relationship a directed edge with declared cardinality.",
      "Modelled hypotheses, multiplicity (testing families and alpha-transfer rules), missing-data strategies, censoring rules, and sensitivity, subgroup and interim analyses.",
      "Introduced reusable analysis and derivation concepts, and machine-readable condition expressions for event and censoring logic.",
    ],
    impact:
      "Statistical intent becomes queryable and comparable across studies. A companion terminology file carries 38 codelists and 206 coded terms aligned to NCI Thesaurus codes.",
    stack: ["USDM v4.0", "ICH E9(R1)", "Knowledge-graph schema", "NCI Thesaurus", "JSON"],
  },
  thread: {
    tag: "SCDM AI Hackathon · Proof of concept",
    title: "The Golden Thread: tag a protocol once, trace every change",
    problem:
      "A protocol and everything derived from it (forms, risk indicators, data checks) live in different systems with no shared identifier. When an amendment lands, someone has to re-read the protocol to find what it invalidates, and that work is neither recorded nor repeatable.",
    did: [
      "Extracted contextual biomedical concepts once, each with a verbatim source quote that is checked against the protocol text.",
      "Coded every concept against four dictionaries (NCIt, LOINC, MedDRA and WHODrug) with category-aware matching.",
      "Drove risk assessment, eCRF generation and data quality checks from the same concept layer, with forward and backward traceability.",
    ],
    impact:
      "On a real 149-page Phase 1/2 vaccine protocol: 209 concepts, 312 evidence-backed links and a 100% quote verification pass rate. The risk assessment run produced 9 critical-to-quality factors, 15 scored risks and 9 key risk indicators, each citing the concepts it rests on.",
    stack: ["Contextual Biomedical Concepts", "NCIt", "LOINC", "MedDRA", "WHODrug", "RBQM", "eCRF", "Python"],
  },
  kg: {
    tag: "Knowledge representation",
    title: "Multi-ontology biomedical knowledge graph",
    problem:
      "Clinical concepts are spread across SNOMED CT, MedDRA, UMLS and other vocabularies. An AI system that cannot link them makes mistakes a clinician would not.",
    did: [
      "Architected foundational biomedical knowledge graphs for a clinical AI platform.",
      "Reconciled concepts across SNOMED CT, UMLS and MedDRA into one connected layer.",
      "Applied pharmacology knowledge to mappings that purely lexical matching gets wrong.",
    ],
    impact:
      "Gives downstream AI and agentic systems a clinically grounded way to reason across vocabularies.",
    stack: ["SNOMED CT", "UMLS", "MedDRA", "LOINC", "DisGeNET", "KEGG", "Graph modelling", "Python"],
  },
  agentic: {
    tag: "Agentic systems",
    title: "Clinical logic for agentic anomaly detection",
    problem:
      "Finding anomalies in trial data takes medical judgement: knowing which values, combinations or timings are clinically implausible.",
    did: [
      "Designed clinical logic pipelines for the Smart Biomedical Concepts Suite, winner of an internal Saama hackathon in 2025.",
      "That suite became a foundational component of Saama's first agentic framework, for data anomaly detection.",
    ],
    impact:
      "Made clinical reasoning a reusable building block that AI agents can call, instead of rules hard-coded for each study.",
    stack: ["Agentic frameworks", "Clinical rules", "Knowledge graphs", "LLM / SLM", "Python"],
  },
  golden: {
    tag: "Model evaluation",
    title: "Golden datasets and clinical validation",
    problem:
      "A clinical model that is mostly right can still be unsafe. Teams need trustworthy ground truth and expert review to know when a model is ready.",
    did: [
      "Created golden datasets for training and testing in-house models.",
      "Reviewed model output by hand against strict clinical accuracy standards.",
    ],
    impact:
      "Gave the team a clinically sound benchmark, so improvements could be measured rather than assumed.",
    stack: ["LLM evaluation", "Dataset curation", "Clinical review", "MedDRA", "SNOMED CT", "Python"],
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
  const navTargets = new Set(links.map((a) => a.hash.slice(1)));
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting && navTargets.has(e.target.id)) {
        links.forEach((a) => a.classList.toggle("is-active", a.hash === "#" + e.target.id));
      }
    }),
    { rootMargin: "-40% 0px -52% 0px" }
  );
  $$("section[id]").forEach((s) => { if (navTargets.has(s.id)) spy.observe(s); });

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
      if (!c) return;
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


  /* ---------- Video (loads YouTube only after the visitor presses play) ---------- */
  const ytFrame = $("#ytFrame");
  if (ytFrame) {
    $("#ytPlay").addEventListener("click", () => {
      const id = ytFrame.dataset.yt;
      ytFrame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="SmartClinSAP, Saama Research" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    });
  }

  /* ---------- Position paper: open when linked ---------- */
  const paper = $("#paper");
  const openPaper = () => { if (paper) paper.open = true; };
  const jump = $("#paperJump");
  if (jump) jump.addEventListener("click", openPaper);
  if (location.hash === "#paper") openPaper();

  /* ---------- Image deterrent & Microscopy plate zoom ---------- */
  document.addEventListener("contextmenu", (e) => { if (e.target.closest(".protect")) e.preventDefault(); });
  document.addEventListener("dragstart", (e) => { if (e.target.closest(".protect")) e.preventDefault(); });

  const plateModal = $("#plateModal");
  if (plateModal) {
    $$("[data-plate]").forEach((el) =>
      el.addEventListener("click", () => {
        const p = PLATES[el.dataset.plate];
        if (!p) return;
        $("#plateBody").innerHTML = `
          <span class="laurel-badge">${p.tag}</span>
          <h2 id="plateTitle">${p.title}</h2>
          <div class="mplate__channels" style="margin-top:0.65rem">${p.channels.map((c) => `<span>${c}</span>`).join("")}</div>
          <div class="plate-modal__stage protect">
            <img src="${p.src}" alt="${p.alt}" draggable="false" />
            <div class="wm" aria-hidden="true"></div>
          </div>
          <p class="plate-modal__caption">${p.caption}</p>
          <p class="plate-modal__credit">Unpublished research micrograph · Copyright rests with the University of Oxford (Milosevic Group, WCHG / NDM). Illustrative portfolio review only; do not download or reproduce.</p>`;
        openModal(plateModal);
      })
    );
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
  const loopStep = (now) => {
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
        const wrappedLoop = (now) => {
          if (!running) return;
          loopStep(now);
          requestAnimationFrame(wrappedLoop);
        };
        requestAnimationFrame(wrappedLoop);
      } else if (!e.isIntersecting) {
        running = false;
      }
    }).observe(svg);
  }
})();
