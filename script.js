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
  clinsap: {
    wide: true,
    tag: "1st place · CDISC AI Innovation Challenge 2026",
    title: "Smart ClinSAP & Study Analysis Definition Model (SADM)",
    metrics: [
      { val: "4–12 wks → Days", lbl: "SAP & code turnaround" },
      { val: "15,000+ / 25,000+", lbl: "Orchestration KG nodes & edges" },
      { val: "100 Pairs", lbl: "Historical Protocol–SAP corpus" },
      { val: "100%", lbl: "Protocol-to-code traceability" },
    ],
    links: [
      { label: "Watch official 2026 submission (YouTube)", url: "https://www.youtube.com/watch?v=MNrXhhSurBw", primary: true },
      { label: "Documentation, user flow & validation reports", url: "https://murugeshmarvel.github.io/Smart-ClinSAP-Doc/#overview" },
    ],
    flow: [
      { step: "Protocol PDF", detail: "Endpoints, estimands & study design" },
      { step: "CDISC USDM", detail: "Structured digital study definitions" },
      { step: "SADM (“USDM Sibling”)", detail: "ICH E9(R1) · TransCelerate · CDISC eSAP & AC/DC" },
      { step: "Orchestration KG", detail: "100 Protocol–SAP pairs · >15k nodes & 25k edges" },
      { step: "SAP + SAS / R", detail: "Reviewer-ready SAP & zero-touch scripts" },
    ],
    problem:
      "Drafting a complex Statistical Analysis Plan (SAP) typically stalls clinical milestones for 4 to 12 weeks because study definitions sit in unstructured protocol prose while analytical execution logic must be reconstructed manually by biostatisticians and programmers.",
    did: [
      "Extracted clinical protocols directly into CDISC USDM and mapped designs to the CDISC eSAP & AC/DC framework via SADM (Study Analysis Definition Model — “The USDM Sibling”), uniting ICH E9(R1) and TransCelerate SAP conventions into machine-readable rules.",
      "Powered protocol-to-statistical translation with a custom Orchestration Knowledge Graph built across 100 historical Protocol-to-SAP pairs (>15,000 nodes and 25,000 edges), optimized for complex oncology endpoints.",
      "Built an agentic pipeline that simultaneously generates reviewer-ready SAP documents and executable SAS and R scripts with full traceability.",
    ],
    impact:
      "Awarded 1st Place in the 2026 CDISC AI Innovation Challenge (securing consecutive wins in 2025 and 2026), transforming months of manual drafting into days of GCP-ready review.",
    stack: ["CDISC USDM", "SADM", "CDISC eSAP & AC/DC", "ICH E9(R1)", "Orchestration Knowledge Graph", "SAS & R Generation", "Agentic AI", "Python"],
  },
  sbc: {
    wide: true,
    tag: "1st Place · CDISC AI Challenge 2025 & 1st Place Poster · SCDM 2026",
    title: "Smart Biomedical Concepts Suite — “The Golden Thread”",
    metrics: [
      { val: "60–70%", lbl: "Faster study start-up" },
      { val: ">90%", lbl: "Initial MedDRA / LOINC / WHODrug accuracy" },
      { val: "40–50 hrs", lbl: "Manual build saved per study" },
      { val: "Up to 90%", lbl: "Fewer audit traceability queries" },
    ],
    links: [
      { label: "CDISC COSMoS & BC Repository", url: "https://github.com/cdisc-org/COSMoS" },
      { label: "CDISC 360i & Data4Knowledge (D4K)", url: "https://github.com/data4knowledge" },
    ],
    figures: [
      {
        tab: "Live Suite UI · INCMOR 0208-301",
        src: "assets/img/sbc-suite-ui.jpg",
        alt: "Smart Biomedical Concepts Suite interface showing BC_CM_VTE_PROPH mapping across SDTM, CDASHIG v2.3, predicate relationships, WHO Drug/MedDRA/LOINC, and EC x CM DQ logic",
        caption: "End-to-end BC mapping for VTE Prophylaxis (INCMOR 0208-301, §6.6.7): a single Biomedical Concept (BC_CM_VTE_PROPH, NCIt C99632) drives SDTM CM Dataset Specialization, CDASHIG v2.3 horizontal log eCRF, variable predicates, external dictionary routing, and cross-domain (EC × CM) EDC query logic.",
      },
      {
        tab: "4-Stage Agentic Pipeline",
        src: "assets/img/sbc-pipeline.jpg",
        alt: "4-stage architecture diagram: Protocol Ingestion & Routing, Semantic Mapping, Knowledge Grounding, and Data Generation",
        caption: "Four-stage architecture combining LLM ingestion routing, dual-prompt clinical entity extraction, LM embeddings + custom SDTM Knowledge Graph grounding, and conformant ODM-XML / aCRF / DQ check generation.",
      },
      {
        tab: "SCDM 2026 1st Place Poster",
        src: "assets/img/scdm/golden-thread-poster-trophy.jpg",
        alt: "Rachinnth Ravichandran holding the SCDM 2026 winner trophy with Saama Technologies colleagues in front of Poster #3: The Golden Thread",
        caption: "Awarded 1st Place in the Poster Presentation at the SCDM 2026 India Annual Conference (Bengaluru) for Poster #3 — The Golden Thread: Automating End-to-End Traceability with Biomedical Concepts.",
      },
    ],
    problem:
      "As clinical trial data moves from unstructured Protocol text through CDASH, SDTM and ADaM, its origin story is frequently lost — creating a manual “Interpretation Gap”, semantic drift across legacy sponsor standards, and regulatory risk.",
    did: [
      "Operationalized CDISC Biomedical Concepts (BCs) as the standards-agnostic “Atomic Unit of Truth”, decoupling clinical intent from rigid downstream implementation structures.",
      "Designed a 4-stage agentic pipeline pairing dual-prompt semantic extraction with custom LM embeddings and an SDTM Knowledge Graph to route entities across CDASH, SDTM, MedDRA, WHODrug and LOINC (>90% pre-review accuracy).",
      "Automated downstream ODM-XML eCRF specifications, mock aCRF forms and cross-domain executable Data Quality (DQ) validation rules (such as flagging missing concomitant VTE prophylaxis during lenalidomide exposure).",
    ],
    impact:
      "Won 1st Place in the 2025 CDISC AI Innovation Challenge (Use Case 2: Biomedical Concept Acceleration), won 1st Place in the Poster Presentation (Poster #3) at the SCDM 2026 India Annual Conference, and featured on stage in Session SESS – 22 in Bengaluru.",
    stack: ["CDISC Biomedical Concepts", "COSMoS & 360i", "CDASHIG v2.3", "SDTMIG v3.2", "ODM-XML", "MedDRA · WHODrug · LOINC", "Knowledge graphs", "Python"],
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
    wide: true,
    tag: "Innovation Excellence Award · SCDM Accelerator Hackathon 2026 (Theme 01: Connected Data Fabric)",
    title: "The CxBCs: Tag Once, Trace Everywhere",
    metrics: [
      { val: "76%", lbl: "Protocols with ≥1 substantial amendment" },
      { val: "7 Properties", lbl: "Proposed CDISC BC extensions" },
      { val: "3 Lenses", lbl: "CRF, DQ & RBQM Function Ontologies" },
      { val: "100%", lbl: "Quote verification pass rate on 149-pp PoC" },
    ],
    figures: [
      {
        tab: "SCDM 2026 Hackathon Winners",
        src: "assets/img/scdm/hackathon-winners-stage.jpg",
        alt: "SCDM Accelerator Hackathon 2026 Industry and Academia Winners on stage featuring CxBC: Tag Once, Trace Everywhere",
        caption: "Honored on stage with the Innovation Excellence Award at the SCDM 2026 Accelerator Hackathon in Bengaluru for CxBC: Tag Once, Trace Everywhere (Saama Technologies).",
      },
    ],
    flow: [
      { step: "Protocol §5.1, p.48", detail: "“Negative serum pregnancy test, 10–14 days before Day 1”" },
      { step: "CxBC BC-039", detail: "NCIt C64851 · timing, population, expected = Negative" },
      { step: "CRF Lens", detail: "IT.LB.LBSPEC · CDASH R/C · ODM eCRF" },
      { step: "DQ Lens", detail: "Check DQC-052 · Golden-tier time-window rule" },
      { step: "RBQM Lens", detail: "CTQ → KRI-PREG-01 (% dosing visits without valid test)" },
    ],
    problem:
      "Every trial function reads the same protocol yet rebuilds an isolated slice of it. With 76% of protocols requiring at least one substantial amendment (Tufts CSDD, 2024), flat concept lists omit who a measurement applies to, visit windows, conditional triggers and safety criticality — forcing error-prone manual hunts across CRFs, edit checks and RBQM plans.",
    did: [
      "Proposed Contextual Biomedical Concepts (CxBCs) — retaining the core CDISC BC unchanged while extending it with Population, Timing, Condition, Expected Values, Criticality, typed Links (requiredBefore, dependsOn) and verbatim sentence-level Source lineage.",
      "Designed sponsor-extensible Function Ontology Lenses (CRF, DQ and RBQM lenses) that project CxBC “bags” through sponsor form libraries, 22 edit-check archetypes, CTQ rules and KRI/QTL thresholds.",
      "Exposed the versioned CxBC library and lenses via a read-only MCP server, with governed Precision, Recall, F1 and reviewer-acceptance scoring against hand-annotated gold sets.",
      "Coded concepts across NCIt, LOINC, MedDRA and WHODrug with forward and backward amendment impact diffing.",
    ],
    impact:
      "Won the Innovation Excellence Award at the SCDM 2026 Accelerator Hackathon in Bengaluru. Validated on a 149-page Phase 1/2 vaccine protocol (209 concepts, 312 evidence-backed links, 100% quote verification pass rate, 9 CTQs, 15 scored risks and 9 KRIs) and extended onto oncology study INCMOR-0208-301.",
    stack: ["Contextual Biomedical Concepts (CxBC)", "Function Ontology Lenses", "Model Context Protocol (MCP)", "NCIt · LOINC · MedDRA · WHODrug", "RBQM (CTQ / KRI / QTL)", "ODM-XML", "Python"],
  },
  kg: {
    tag: "Knowledge representation",
    title: "Multi-ontology biomedical knowledge graph",
    problem:
      "Clinical concepts are spread across SNOMED CT, MedDRA, UMLS, LOINC, WHODrug and CDISC Biomedical Concepts. An AI system that cannot link them makes mistakes a clinician would not.",
    did: [
      "Architected foundational biomedical knowledge graphs for clinical AI and agentic platforms.",
      "Reconciled concepts across SNOMED CT, UMLS, MedDRA, LOINC and WHODrug into one connected reasoning layer.",
      "Applied pharmacology knowledge to cross-vocabulary mappings that purely lexical matching gets wrong.",
    ],
    impact:
      "Gives downstream AI and agentic systems across Smart BC Suite and Smart ClinSAP a clinically grounded substrate to reason across vocabularies.",
    stack: ["SNOMED CT", "UMLS", "MedDRA", "WHODrug", "LOINC", "DisGeNET", "KEGG", "Graph modelling", "Python"],
  },
  agentic: {
    tag: "Agentic systems",
    title: "Clinical logic for agentic anomaly detection",
    problem:
      "Finding anomalies in trial data takes medical judgement: knowing which values, combinations or timings are clinically implausible.",
    did: [
      "Designed clinical logic pipelines for the Smart Biomedical Concepts Suite, winner of an internal Saama hackathon in 2025.",
      "Paired cross-domain biomedical concept predicates (such as EC × CM exposure vs. mandatory prophylaxis checks) with constrained agentic reasoning in Saama's first data anomaly detection framework.",
    ],
    impact:
      "Made clinical reasoning a reusable building block that AI agents can call, instead of rules hard-coded for each study.",
    stack: ["Agentic frameworks", "CDISC Biomedical Concepts", "Cross-domain DQ logic", "Knowledge graphs", "LLM / SLM", "Python"],
  },
  golden: {
    tag: "Model evaluation & governance",
    title: "Golden datasets and governed clinical validation",
    problem:
      "Direct-LLM outputs produce untraceable free text, and a clinical model that is mostly right can still be unsafe. Teams need trustworthy ground truth and step-level scoring to know when a pipeline is ready.",
    did: [
      "Created hand-annotated golden datasets across Biomedical Concepts, context properties, typed links and protocol-to-SAP mappings.",
      "Defined Precision, Recall, F1 and RBQM reviewer-acceptance harnesses to score prompt, ontology and model iterations under governed guardrails.",
    ],
    impact:
      "Gave engineering and clinical teams measurable, auditable accuracy gates rather than unverified free-text outputs.",
    stack: ["Golden datasets", "Precision / Recall / F1 harnesses", "Clinical review", "MedDRA & SNOMED CT", "Python"],
  },
};

/* ==========================================================
   Capabilities
   ========================================================== */
const SKILLS = {
  ai: {
    key: [
      "CDISC USDM & SADM",
      "CDISC Biomedical Concepts (BC & CxBC)",
      "Biomedical & Orchestration Knowledge Graphs",
      "Agentic AI Frameworks",
      "Function Ontology Lenses (CRF / DQ / RBQM)",
      "Golden Dataset & F1 Scoring Harnesses",
    ],
    rest: [
      "CDISC eSAP & AC/DC",
      "ICH E9(R1) Estimands",
      "SNOMED CT",
      "UMLS",
      "MedDRA",
      "WHODrug",
      "LOINC Mapping",
      "ODM-XML & Define-XML",
      "Model Context Protocol (MCP)",
      "DisGeNET & KEGG",
      "Digital Data Flow (DDF)",
    ],
  },
  comp: {
    key: ["Python", "R", "SAS / R Analytical Automation", "Structure-Based Drug Design", "Molecular Docking"],
    rest: ["Schrödinger Suite", "ADMET Analysis", "Executable DQ Rule Generation", "Rapid UI Prototyping", "ImageJ", "GraphPad Prism"],
  },
  lab: {
    key: ["High-Throughput Screening (HTS)", "iPSC-Derived Human Dopaminergic Neurons", "Confocal & Super-Resolution Microscopy", "HPLC-MS (TOF)"],
    rest: ["Stem Cell Differentiation", "Primary & Immortalised Cell Lines", "Live-Cell Imaging", "siRNA Knockdown", "Plasmid Amplification & Transfection", "qPCR / PCR", "Western Blot", "ELISA", "Flow Cytometry", "LC-MS & Chromatography", "Liquid Handling Systems", "Hepatocyte Toxicology (LDH)"],
  },
  lead: {
    key: ["0 → 1 Clinical Product Leadership", "2× CDISC Challenge Winner", "2× SCDM 2026 Award Winner & Speaker", "Research Laboratory Management"],
    rest: ["Cross-Functional SME Bridging", "Quality by Design (QbD) & RBQM", "GLP Documentation", "EU-OSHA Compliance", "Clinical Trial Validation", "Oracle Procurement & Operations", "MSc Supervision & Mentorship", "Clinical Trials Operations (Johns Hopkins)"],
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
  const casePanel = $(".modal__panel", caseModal);
  $$("[data-case]").forEach((card) =>
    card.addEventListener("click", () => {
      const c = CASES[card.dataset.case];
      if (!c) return;
      casePanel.classList.toggle("modal__panel--wide", !!c.wide);

      const metricsHtml = c.metrics
        ? `<dl class="case__metrics">${c.metrics
            .map((m) => `<div><dt>${m.val}</dt><dd>${m.lbl}</dd></div>`)
            .join("")}</dl>`
        : "";

      const linksHtml = c.links
        ? `<div class="case__links">${c.links
            .map(
              (l) =>
                `<a class="btn ${l.primary ? "btn--primary" : "btn--ghost"} btn--sm" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`
            )
            .join("")}</div>`
        : "";

      const flowHtml = c.flow
        ? `<div class="case__flow" aria-label="End-to-end architecture flow">${c.flow
            .map(
              (f, i) => `
              <div class="case__step">
                <span class="case__step-num">${String(i + 1).padStart(2, "0")}</span>
                <b>${f.step}</b>
                <span>${f.detail}</span>
              </div>`
            )
            .join("")}</div>`
        : "";

      const figuresHtml = c.figures
        ? `<div class="case__media">
            ${
              c.figures.length > 1
                ? `<div class="case__ftabs" role="tablist" aria-label="Architecture views">${c.figures
                    .map(
                      (f, i) =>
                        `<button role="tab" class="ptab ${i === 0 ? "is-active" : ""}" data-fig="${i}" aria-selected="${i === 0}">${f.tab}</button>`
                    )
                    .join("")}</div>`
                : ""
            }
            <figure class="case__fig">
              <a id="caseFigLink" href="${c.figures[0].src}" target="_blank" rel="noopener" title="Open full-resolution figure in new tab">
                <img id="caseFigImg" src="${c.figures[0].src}" alt="${c.figures[0].alt}" loading="lazy" />
              </a>
              <figcaption id="caseFigCap">${c.figures[0].caption}</figcaption>
            </figure>
          </div>`
        : "";

      $("#caseBody").innerHTML = `
        <span class="laurel-badge">${c.tag}</span>
        <h2 id="caseTitle">${c.title}</h2>
        ${linksHtml}
        ${metricsHtml}
        ${figuresHtml}
        ${flowHtml}
        <div class="case__grid">
          <div class="case__block"><h4>Clinical &amp; architectural challenge</h4><p>${c.problem}</p></div>
          <div class="case__block"><h4>Contribution</h4><ul>${c.did.map((d) => `<li>${d}</li>`).join("")}</ul></div>
          <div class="case__block"><h4>Outcome</h4><p>${c.impact}</p></div>
          <div class="case__block"><h4>Standards &amp; stack</h4><div class="case__stack">${c.stack.map((s) => `<span>${s}</span>`).join("")}</div></div>
        </div>`;

      if (c.figures && c.figures.length > 1) {
        $$("[data-fig]", $("#caseBody")).forEach((btn) =>
          btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.fig);
            const fig = c.figures[idx];
            $("#caseFigImg").src = fig.src;
            $("#caseFigImg").alt = fig.alt;
            $("#caseFigLink").href = fig.src;
            $("#caseFigCap").textContent = fig.caption;
            $$("[data-fig]", $("#caseBody")).forEach((b) => {
              const active = b === btn;
              b.classList.toggle("is-active", active);
              b.setAttribute("aria-selected", active);
            });
          })
        );
      }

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
  const plateKeys = Object.keys(PLATES);
  let activePlateKey = "fig1";
  const renderPlateDossier = (key) => {
    const p = PLATES[key];
    if (!p) return;
    activePlateKey = key;
    const idx = plateKeys.indexOf(key);
    $("#plateBody").innerHTML = `
      <div class="plate-modal__tabs" role="tablist" aria-label="Confocal microscopy plates">
        ${plateKeys
          .map(
            (k, i) =>
              `<button type="button" role="tab" class="ptab ${k === key ? "is-active" : ""}" data-switch-plate="${k}" aria-selected="${k === key}">Fig. ${i + 1}</button>`
          )
          .join("")}
      </div>
      <span class="laurel-badge">${p.tag}</span>
      <h2 id="plateTitle">${p.title}</h2>
      <div class="mplate__channels" style="margin-top:0.65rem">${p.channels.map((c) => `<span>${c}</span>`).join("")}</div>
      <div class="plate-modal__stage protect">
        <img src="${p.src}" alt="${p.alt}" draggable="false" />
        <div class="wm" aria-hidden="true"></div>
      </div>
      <p class="plate-modal__caption">${p.caption}</p>
      <div class="plate-modal__foot">
        <p class="plate-modal__credit">Unpublished research micrograph · Copyright rests with the University of Oxford (Milosevic Group, WCHG / NDM). Illustrative portfolio review only; do not download or reproduce.</p>
        <div class="plate-modal__pager">
          <button type="button" class="btn btn--ghost btn--sm" data-switch-plate="${plateKeys[(idx - 1 + plateKeys.length) % plateKeys.length]}">Previous plate</button>
          <button type="button" class="btn btn--ghost btn--sm" data-switch-plate="${plateKeys[(idx + 1) % plateKeys.length]}">Next plate</button>
        </div>
      </div>`;

    $$("[data-switch-plate]", $("#plateBody")).forEach((btn) =>
      btn.addEventListener("click", () => renderPlateDossier(btn.dataset.switchPlate))
    );
  };

  if (plateModal) {
    $$("[data-plate]").forEach((el) =>
      el.addEventListener("click", () => {
        renderPlateDossier(el.dataset.plate || "fig1");
        openModal(plateModal);
      })
    );
    addEventListener("keydown", (e) => {
      if (plateModal.hidden) return;
      const idx = plateKeys.indexOf(activePlateKey);
      if (e.key === "ArrowRight") renderPlateDossier(plateKeys[(idx + 1) % plateKeys.length]);
      if (e.key === "ArrowLeft") renderPlateDossier(plateKeys[(idx - 1 + plateKeys.length) % plateKeys.length]);
    });
  }

  /* ---------- SCDM 2026 Conference Photo Lightbox ---------- */
  const SCDM_PHOTOS = [
    {
      tab: "1st Place Poster",
      tag: "1st Place · Poster Awards · SCDM 2026",
      title: "Receiving 1st Place in the Poster Presentation",
      src: "assets/img/scdm/poster-award-stage.jpg",
      alt: "Rachinnth Ravichandran on stage receiving 1st Place in the Poster Presentation for Poster #3 at SCDM 2026 Bengaluru",
      caption:
        "Receiving 1st Place at the SCDM 2026 India Annual Conference Awards Ceremony in Bengaluru for Poster #3 — The Golden Thread: Automating End-to-End Traceability with Biomedical Concepts.",
    },
    {
      tab: "Hackathon Winners",
      tag: "Innovation Excellence Award · SCDM Accelerator Hackathon 2026",
      title: "SCDM Accelerator Hackathon 2026 — Innovation Excellence Award",
      src: "assets/img/scdm/hackathon-winners-stage.jpg",
      alt: "SCDM Accelerator Hackathon 2026 Industry and Academia Winners on stage featuring CxBC: Tag Once, Trace Everywhere by Saama Technologies",
      caption:
        "On stage at the SCDM 2026 India Annual Conference as Innovation Excellence Award winners for The CxBCs: Tag Once, Trace Everywhere (Theme 01: Connected Clinical Development Data Fabric).",
    },
    {
      tab: "Poster #3 & Trophy",
      tag: "Poster #3 · SCDM 2026 India Annual Conference",
      title: "The Golden Thread Poster Display & Winner Trophy",
      src: "assets/img/scdm/golden-thread-poster-trophy.jpg",
      alt: "Rachinnth holding the SCDM 2026 winner trophy with Saama Technologies colleagues in front of Poster #3: The Golden Thread",
      caption:
        "With Saama Technologies colleagues holding the SCDM 2026 award trophy in front of Poster #3 — The Golden Thread: Automating End-to-End Traceability with Biomedical Concepts.",
    },
    {
      tab: "Conference Backdrop",
      tag: "3 – 5 December 2026 · Bengaluru, India",
      title: "Saama Leadership & Research Team at SCDM 2026",
      src: "assets/img/scdm/team-trophy-backdrop.jpg",
      alt: "Saama Technologies team with the SCDM 2026 award trophy at the SCDM 2026 India Annual Conference backdrop",
      caption:
        "Celebrating both SCDM 2026 awards with Saama Technologies colleagues at the SCDM 2026 India Annual Conference in Bengaluru.",
    },
    {
      tab: "Saama Research",
      tag: "SCDM 2026 · Bengaluru, India",
      title: "Saama Research & Engineering Team",
      src: "assets/img/scdm/saama-research-team.jpg",
      alt: "Rachinnth Ravichandran with Saama Research colleagues in the SCDM 2026 conference hall",
      caption:
        "With core Saama Research engineering colleagues across the Biomedical Concepts, CxBC, and clinical data fabric tracks in Bengaluru.",
    },
    {
      tab: "Bengaluru Delegation",
      tag: "SCDM 2026 · Bengaluru, India",
      title: "Colleagues & Clinical Data Peers at SCDM 2026",
      src: "assets/img/scdm/conference-delegates-group.jpg",
      alt: "Group photograph with colleagues and delegates at the SCDM 2026 India Annual Conference",
      caption:
        "Connecting with colleagues and clinical data management leaders during the three-day SCDM 2026 India Annual Conference.",
    },
  ];

  const scdmPhotoModal = $("#scdmPhotoModal");
  let activeScdmIdx = 0;
  const renderScdmPhoto = (idx) => {
    const n = SCDM_PHOTOS.length;
    activeScdmIdx = ((idx % n) + n) % n;
    const p = SCDM_PHOTOS[activeScdmIdx];
    $("#scdmPhotoBody").innerHTML = `
      <div class="plate-modal__tabs" role="tablist" aria-label="SCDM 2026 photographs">
        ${SCDM_PHOTOS.map(
          (item, i) =>
            `<button type="button" role="tab" class="ptab ${i === activeScdmIdx ? "is-active" : ""}" data-switch-scdm="${i}" aria-selected="${i === activeScdmIdx}">${item.tab}</button>`
        ).join("")}
      </div>
      <span class="laurel-badge">${p.tag}</span>
      <h2 id="scdmPhotoTitle">${p.title}</h2>
      <div class="plate-modal__stage">
        <img src="${p.src}" alt="${p.alt}" />
      </div>
      <p class="plate-modal__caption">${p.caption}</p>
      <div class="plate-modal__foot">
        <p class="plate-modal__credit">SCDM 2026 India Annual Conference · 3–5 December 2026 · Bengaluru, India.</p>
        <div class="plate-modal__pager">
          <button type="button" class="btn btn--ghost btn--sm" data-switch-scdm="${activeScdmIdx - 1}">Previous photo</button>
          <button type="button" class="btn btn--ghost btn--sm" data-switch-scdm="${activeScdmIdx + 1}">Next photo</button>
        </div>
      </div>`;

    $$("[data-switch-scdm]", $("#scdmPhotoBody")).forEach((btn) =>
      btn.addEventListener("click", () => renderScdmPhoto(Number(btn.dataset.switchScdm)))
    );
  };

  if (scdmPhotoModal) {
    $$("[data-scdm-photo]").forEach((el) =>
      el.addEventListener("click", () => {
        renderScdmPhoto(Number(el.dataset.scdmPhoto) || 0);
        openModal(scdmPhotoModal);
      })
    );
    addEventListener("keydown", (e) => {
      if (scdmPhotoModal.hidden) return;
      if (e.key === "ArrowRight") renderScdmPhoto(activeScdmIdx + 1);
      if (e.key === "ArrowLeft") renderScdmPhoto(activeScdmIdx - 1);
    });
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
    $$("#pathway .ptab").forEach((b) => {
      const on = b.dataset.state === s;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
    });
  };
  $$("#pathway .ptab").forEach((b) => b.addEventListener("click", () => setState(b.dataset.state)));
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
