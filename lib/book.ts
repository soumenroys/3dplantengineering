// lib/book.ts
// Every fact on the site comes from here. Chapter content is drawn from the
// final manuscript (9 chapters); store links are the ones the site already used.

export const SITE_URL = "https://www.3dplantengineering.com";
export const PORTFOLIO_URL = "https://www.soumenroy.com";

export const BOOK = {
  title: "Mastering 3D Plant Engineering, Digitalisation & Automation",
  short: "Mastering 3D Plant Engineering",
  authors: "S. B. Sengupta & Soumen Roy",
  isbn: "978-93-49311-76-3",
  publisher: "White Falcon Publishing",
  asin: "B0F9GXGZ96",
  cover: "/images/cover.jpg",
  back: "/images/back-cover.jpg",
  sample: "/sample/Sample.pdf",
  pressZip: "/press/press-kit.zip",
  pressSheet: "/press/press-sheet.pdf",
  email: "plantengineering3d@gmail.com",
};

export const SOCIAL = {
  facebook: "https://www.facebook.com/profile.php?id=61579794313524",
  instagram: "https://www.instagram.com/3dplantengineering/",
  youtube: "https://www.youtube.com/@3DPlantEngineering-e4f3b/videos",
  goodreads: "https://www.goodreads.com/author/list/34690983.Soumen_Roy",
  linkedin: "https://www.linkedin.com/in/3d-plant-engineering-5b1633387/",
};

// ── Stores ────────────────────────────────────────────────────────────────
export type CC =
  | "IN" | "US" | "UK" | "CA" | "AU" | "DE" | "FR" | "ES" | "IT" | "NL" | "PL" | "SE" | "JP" | "MX" | "BR";

export const AMAZON: { cc: CC; name: string; domain: string; flag: string }[] = [
  { cc: "IN", name: "India", domain: "amazon.in", flag: "🇮🇳" },
  { cc: "US", name: "United States", domain: "amazon.com", flag: "🇺🇸" },
  { cc: "UK", name: "United Kingdom", domain: "amazon.co.uk", flag: "🇬🇧" },
  { cc: "CA", name: "Canada", domain: "amazon.ca", flag: "🇨🇦" },
  { cc: "AU", name: "Australia", domain: "amazon.com.au", flag: "🇦🇺" },
  { cc: "DE", name: "Germany", domain: "amazon.de", flag: "🇩🇪" },
  { cc: "FR", name: "France", domain: "amazon.fr", flag: "🇫🇷" },
  { cc: "ES", name: "Spain", domain: "amazon.es", flag: "🇪🇸" },
  { cc: "IT", name: "Italy", domain: "amazon.it", flag: "🇮🇹" },
  { cc: "NL", name: "Netherlands", domain: "amazon.nl", flag: "🇳🇱" },
  { cc: "PL", name: "Poland", domain: "amazon.pl", flag: "🇵🇱" },
  { cc: "SE", name: "Sweden", domain: "amazon.se", flag: "🇸🇪" },
  { cc: "JP", name: "Japan", domain: "amazon.co.jp", flag: "🇯🇵" },
  { cc: "MX", name: "Mexico", domain: "amazon.com.mx", flag: "🇲🇽" },
  { cc: "BR", name: "Brazil", domain: "amazon.com.br", flag: "🇧🇷" },
];

export const amazonUrl = (cc: CC) => {
  const s = AMAZON.find((a) => a.cc === cc) ?? AMAZON[1];
  return `https://www.${s.domain}/dp/${BOOK.asin}`;
};

export const OTHER_STORES = [
  {
    name: "Flipkart",
    note: "India",
    url: "https://www.flipkart.com/product/p/itme?pid=9789349311763",
  },
  {
    name: "Amazon.com",
    note: "Another Amazon.com listing (US store)",
    url: "https://www.amazon.com/dp/B0F7M239VJ",
  },
  {
    name: "White Falcon Publishing",
    note: "Publisher's store",
    url: "https://store.whitefalconpublishing.com/products/mastering-3d-plant-engineering-digitalisation-automation",
  },
];

export const withUTM = (url: string, content: string) =>
  `${url}${url.includes("?") ? "&" : "?"}utm_source=site&utm_medium=cta&utm_campaign=book&utm_content=${encodeURIComponent(content)}`;

// ── Chapters (from the manuscript) ───────────────────────────────────────
export type Theme = "Foundations" | "Modelling" | "Digitalisation" | "Data & documents" | "Lifecycle & operations" | "AI & automation";

export type Chapter = {
  n: number;
  slug: string;
  title: string;
  short: string;
  kicker: string;
  summary: string;
  ideas: string[];
  sections: string[];
  themes: Theme[];
  figure: { src: string; caption: string; w: number; h: number };
};

export const CHAPTERS: Chapter[] = [
  {
    n: 1,
    slug: "fundamental-concepts",
    title: "Fundamental Concepts of 3D Plant Engineering",
    short: "Fundamentals",
    kicker: "Why intelligent models replaced drawings",
    summary:
      "Introduces 3D plant engineering as an integrated approach built around intelligent models and a shared plant database. It traces how digital models replaced physical ones, how the software stack fits together, and how distributed teams work on one model across locations.",
    ideas: [
      "The model and its database, not the drawing, become the source of truth.",
      "Drawings, BOQs, line lists and isometrics are extracted, not drafted.",
      "Central and local servers with replication remove latency for multi-office teams.",
      "Product engineering and plant engineering use different workflows and tools.",
    ],
    sections: [
      "Introduction",
      "Background and evolution of 3D modelling",
      "Basic understanding of 3D plant engineering",
      "3D plant technology and software",
      "Distributed architecture: work share and interoperability",
      "3D engineering for product and plant engineering applications",
    ],
    themes: ["Foundations"],
    figure: { src: "/images/figures/ch1-integration-matrix.webp", caption: "Fig. 1.1 — A typical software integration matrix with interoperability and data exchange.", w: 1057, h: 571 },
  },
  {
    n: 2,
    slug: "workflow-interoperability-collaboration",
    title: "3D Engineering Workflow, Interoperability and Collaboration",
    short: "Workflow & interoperability",
    kicker: "How multi-discipline teams build one model",
    summary:
      "Sets out the sequence of 3D engineering, from the lead group's first model to daily and milestone reviews. It explains upstream, side-stream and downstream interoperability, the three ways data moves between tools, and what a good collaboration platform must provide.",
    ideas: [
      "A lead discipline builds the first building model; others work from it.",
      "Data moves by native format, neutral format (STEP, IFC, CIS/2) or API.",
      "ISO 15926 is the reference for interoperability across platforms.",
      "Collaboration needs central storage, access control, scale and history.",
    ],
    sections: [
      "3D engineering workflow",
      "Interoperability of software",
      "Native, neutral and API data exchange",
      "ISO 15926",
      "Software integration matrix",
      "Collaborative engineering using a 3D platform",
    ],
    themes: ["Foundations", "Modelling"],
    figure: { src: "/images/figures/ch2-workflow.webp", caption: "Fig. 2.1 — A function-based 3D plant engineering workflow.", w: 1053, h: 880 },
  },
  {
    n: 3,
    slug: "modelling-approach-data-intelligence",
    title: "3D Modelling Approach, Data Types and Intelligence",
    short: "Modelling & intelligence",
    kicker: "Tag data, library data, clashes and 4D to 7D",
    summary:
      "The core of the book. It walks through the steps of a 3D project from set-up to the as-built model, the 30%, 60% and 90% reviews, tag and library data, and the intelligence that links P&IDs to the 3D model. It then covers clash detection and the move from 4D time to 7D operations.",
    ideas: [
      "Three milestone reviews: 30% mass model, 60% basic, 90% detail.",
      "Intelligent P&IDs carry attributes into every downstream system.",
      "Hard clashes and soft clashes are found and resolved at design time.",
      "4D adds time, 5D cost, 6D sustainability and 7D operations and maintenance.",
    ],
    sections: [
      "Basic steps of 3D modelling",
      "Concept of data: tag data and library data",
      "Intelligence in P&ID creation and detail modelling",
      "Reduction of cost, time and risk",
      "Review and clash detection",
      "4D simulation in BIM",
      "5D, 6D and 7D in 3D plant engineering",
    ],
    themes: ["Modelling", "Lifecycle & operations"],
    figure: { src: "/images/figures/ch3-4d-to-7d.webp", caption: "Fig. 3.7.1 — Summary of the 3D model and simulation from 4D to 7D.", w: 1400, h: 856 },
  },
  {
    n: 4,
    slug: "customization",
    title: "Customization in 3D Modelling",
    short: "Customization",
    kicker: "Libraries, symbols, isometrics and commodity codes",
    summary:
      "Explains how customizing bulk library data, tagged items and P&ID symbols removes repeated data entry and errors. It covers isometric sheet customization, block models for repeated assemblies, and commodity coding of bulk piping items for BOQ and inventory.",
    ideas: [
      "Customize once, and every model inherits correct attributes.",
      "P&ID symbols follow ISA S5.1, ISO 10628 and BS 5070.",
      "Isometrics come off the model almost instantly in a set format.",
      "A 12 to 16 character commodity code consolidates piping across pipe classes.",
    ],
    sections: [
      "Concept of customization",
      "Bulk library, tagged item and P&ID symbol customization",
      "Isometric sheet customization",
      "Creation of block models",
      "Commodity coding for bulk items",
    ],
    themes: ["Modelling", "Data & documents"],
    figure: { src: "/images/figures/ch4-commodity-code.webp", caption: "A typical commodity code structure for pipes and nipples.", w: 789, h: 429 },
  },
  {
    n: 5,
    slug: "plant-lifecycle-management",
    title: "3D Modelling and Its Application in Overall Plant Life Cycle Management",
    short: "Plant life cycle set-up",
    kicker: "Setting up the organisation and the software",
    summary:
      "Covers project set-up at two levels: the organisation (leaders, champions, change management, pilot, SOPs) and the software (project data, catalogs, specifications, branch tables, equipment queries, custom components). It closes with level of detail, from LOD 100 to LOD 500.",
    ideas: [
      "Eight organisational steps, from naming champions to scaling up.",
      "Catalogs, specifications and branch tables are set before modelling.",
      "Custom components need parametric relationships between parts.",
      "LOD decides the platform and the templates a project needs.",
    ],
    sections: [
      "3D modelling across the plant life cycle",
      "3D project set-up: organisation and software",
      "Custom library set-up",
      "Specification set-up and branch tables",
      "Equipment creation and query customization",
      "Template standardization and level of detail",
    ],
    themes: ["Foundations", "Lifecycle & operations"],
    figure: { src: "/images/figures/ch5-lifecycle.webp", caption: "Fig. 5.1 — The 3D plant engineering lifecycle.", w: 892, h: 812 },
  },
  {
    n: 6,
    slug: "digitalization",
    title: "Digitalization in 3D Plant Engineering",
    short: "Digitalization",
    kicker: "From satellite to underground, and the digital twin",
    summary:
      "Explains eight digitalization techniques and how each one is integrated with the 3D plant model: satellite remote sensing, GIS, airborne photogrammetry, digital photogrammetry (reality modelling), laser scanning, holographic models, ground penetrating radar and digital twins. It ends with one integrated workflow across all of them.",
    ideas: [
      "Satellite and GIS cover large areas; photogrammetry gives plant detail.",
      "LiDAR point clouds capture existing plant for brownfield work.",
      "Ground penetrating radar maps buried pipes, cables and foundations.",
      "A digital twin links the model to live sensor data, then ML and AI.",
    ],
    sections: [
      "Remote sensing using satellite technology",
      "Geographical information system",
      "Airborne photogrammetry",
      "Digital photogrammetry and reality modelling",
      "Laser scanning (LiDAR)",
      "Holographic model",
      "Ground penetrating radar",
      "Digital twins",
      "Integrated workflow using all techniques",
    ],
    themes: ["Digitalisation"],
    figure: { src: "/images/figures/ch6-phases.webp", caption: "Fig. 6.4.8 — Phases of plant engineering, from satellite imagery to the integrated model.", w: 1211, h: 723 },
  },
  {
    n: 7,
    slug: "document-management",
    title: "Document Management System and Its Application in 3D Plant Engineering",
    short: "Document management",
    kicker: "Controlling every drawing, model and revision",
    summary:
      "Defines the electronic document and traces document management from photocopiers to cloud repositories. It compares engineering DMS such as ProjectWise, Vault and Buzzsaw with general DMS, and covers indexing, search, numbering with WBS, x-referencing, file protection, encryption and NLP search.",
    ideas: [
      "Every object in the model can list and open its latest documents.",
      "Engineering DMS edit native files; general DMS do not.",
      "Document numbers built on the WBS make search logical.",
      "NLP lets a user ask for documents in plain language.",
    ],
    sections: [
      "The definition of document and document management",
      "Evolution of document management",
      "Document management for 3D plant engineering",
      "Major functions of a DMS",
      "Current technologies and trends in EDMS",
      "Overall benefits of EDMS",
    ],
    themes: ["Data & documents"],
    figure: { src: "/images/figures/ch7-cloud-dms.webp", caption: "Fig. 7.6.1 — Cloud-based DMS between offices through an internet service provider.", w: 764, h: 797 },
  },
  {
    n: 8,
    slug: "capital-project-lifecycle",
    title: "3D Modelling for Capital Project Lifecycle Management",
    short: "Capital project lifecycle",
    kicker: "cPLM, BIM, ERP and ISO 19650",
    summary:
      "Shows how the 3D model and its database serve the whole capital project, from design to operation and maintenance. It contrasts PLM with capital project lifecycle management (cPLM), links cPLM with BIM and ERP from order to delivery, and explains ISO 19650 and the common data environment.",
    ideas: [
      "cPLM is data-centric where PLM is file and part-centric.",
      "BIM plans quantities; ERP records actual purchase and spend.",
      "Fabrication drawings can flow straight to CNC machines.",
      "ISO 19650 and a common data environment give one source of truth.",
    ],
    sections: [
      "3D model-based lifecycle management: PLM and cPLM",
      "cPLM and BIM",
      "ERP, cPLM and BIM: how they relate",
      "How cPLM adds value alongside 3D plant engineering",
      "Document management in cPLM",
      "Advantages, challenges and the future of cPLM",
      "cPLM with ML and AI",
      "ISO standards and ISO 19650",
    ],
    themes: ["Lifecycle & operations", "Data & documents"],
    figure: { src: "/images/figures/ch8-erp-bim.webp", caption: "Fig. 9.3-2 — Data flow between ERP and BIM.", w: 1088, h: 416 },
  },
  {
    n: 9,
    slug: "digitalization-automation-operations",
    title: "Digitalization and Automation in Operation & Maintenance",
    short: "Operations & automation",
    kicker: "Industry 4.0, from sensors to the cloud",
    summary:
      "Builds the Industry 4.0 stack level by level: cloud, BIM with ERP, MES, PLC and SCADA, automation, and sensors. It then looks at IIoT, machine learning, AI, NLP, RPA, blockchain, big data, adaptive engineering and manufacturing, augmented reality, autonomous robots and cyber-physical systems in plant engineering.",
    ideas: [
      "Five levels plus sensors: cloud, ERP+BIM, MES, SCADA, automation.",
      "MES feeds live data to both ERP and the digital twin.",
      "ML can clean LiDAR and GPR data and filter irrelevant clashes.",
      "NLP turns a spoken question into a query on the plant database.",
    ],
    sections: [
      "Level 5: cloud collaboration",
      "Level 4: BIM and ERP",
      "Level 3: MES with BIM and ERP",
      "Level 2: PLC and SCADA",
      "Level 1: automation with BIM",
      "IIoT and Industry 4.0",
      "ML, deep learning and AI",
      "NLP, RPA and blockchain",
      "Big data, adaptive engineering and adaptive manufacturing",
      "Augmented reality, autonomous robots and cyber-physical systems",
    ],
    themes: ["Lifecycle & operations", "AI & automation"],
    figure: { src: "/images/figures/ch9-industry40.webp", caption: "Fig. 9.1 — The layered architecture of Industry 4.0.", w: 471, h: 418 },
  },
];

export const THEMES: Theme[] = ["Foundations", "Modelling", "Digitalisation", "Data & documents", "Lifecycle & operations", "AI & automation"];

// ── Satellite to underground (Chapter 6) ────────────────────────────────
export const LAYERS = [
  {
    key: "sat",
    name: "Satellite remote sensing",
    scale: "Country, state, district",
    what: "Active or passive sensors on satellites capture imagery over very large areas.",
    how: "Raster imagery is converted to vector, giving a digital elevation model for cut-and-fill and grade levels.",
  },
  {
    key: "gis",
    name: "GIS",
    scale: "City and region",
    what: "Geodata from imagery, GPS and surveys is cleaned and stored in a geodatabase.",
    how: "Elevation data becomes a 3D terrain model on which the plant mass model sits.",
  },
  {
    key: "air",
    name: "Airborne photogrammetry",
    scale: "Site and township",
    what: "Overlapping stereo photos from aircraft or UAVs are measured to recover 3D ground coordinates.",
    how: "Block bundle adjustment removes parallax; orthophotos align with the plant model on one coordinate system.",
  },
  {
    key: "drone",
    name: "Digital photogrammetry",
    scale: "Plant and facility",
    what: "Reality modelling software builds 3D models from drone images using structure from motion.",
    how: "The geocoded reality model merges directly with new plant models, such as proposed silos.",
  },
  {
    key: "lidar",
    name: "Laser scanning (LiDAR)",
    scale: "Equipment and structure",
    what: "Laser pulses measure millions of points by time of flight to form a point cloud.",
    how: "After cleaning and segmentation, the point cloud is geo-referenced and joined to the BIM model for brownfield work.",
  },
  {
    key: "bim",
    name: "3D plant model (BIM)",
    scale: "The engineered plant",
    what: "The intelligent multi-discipline model with its database, at the centre of everything.",
    how: "All other layers are referenced to it through a common origin, coordinate system and north.",
  },
  {
    key: "holo",
    name: "Holographic model",
    scale: "Any scale",
    what: "A light-based 3D projection that can be viewed without glasses, and made interactive.",
    how: "BIM data is exported (FBX) to a real-time engine and projected, with motion sensors for interaction.",
  },
  {
    key: "gpr",
    name: "Ground penetrating radar",
    scale: "Below ground",
    what: "Electromagnetic pulses reveal buried pipes, cables, slabs and voids without digging.",
    how: "After coordinate and amplitude correction, results are plotted in CAD and then in the 3D working model.",
  },
  {
    key: "twin",
    name: "Digital twin",
    scale: "The operating plant",
    what: "The 3D model linked to live sensor data so that it behaves like the real plant.",
    how: "LOD 400 model, then simulation, sensors, machine learning and finally AI-driven decisions.",
  },
] as const;

// ── Review milestones and LOD (Chapters 3 and 5) ────────────────────────
export const MILESTONES = [
  { pct: "30%", name: "Mass model", lod: "LOD 100–200", text: "Buildings as blocks, services located. Equipment, line, drive, valve and instrument lists come from the P&ID." },
  { pct: "60%", name: "Basic engineering", lod: "LOD 300", text: "Foundations, nozzles and vendor data firm up. GA drawings can be extracted, with a hold register for open items." },
  { pct: "90%", name: "Detail engineering", lod: "LOD 350–400", text: "Holds cleared, final vendor data in. Detail and fabrication drawings, BOQ and final lists come off the model." },
  { pct: "RFC", name: "Released for construction", lod: "LOD 400", text: "Drawings released for construction and fabrication. Site changes flow back into the 90% model." },
  { pct: "As-built", name: "As-built model", lod: "LOD 500", text: "The model matches what was built and becomes the base for operation, maintenance and the digital twin." },
];

export const DIMENSIONS = [
  { d: "3D", name: "Model", text: "Geometry plus an intelligent database of every tagged and library item." },
  { d: "4D", name: "Time", text: "The model linked to the project schedule, showing planned against actual progress." },
  { d: "5D", name: "Cost", text: "Budget and actual spend added, so cost overruns show against activities." },
  { d: "6D", name: "Sustainability", text: "Environmental data added to judge the impact of design and construction choices." },
  { d: "7D", name: "Operation & maintenance", text: "O&M data added after handover to improve plant performance and maintenance." },
];

export const INDUSTRY40 = [
  { lvl: "Level 5", name: "Cloud", text: "Engineering and operating data published in IaaS, SaaS or PaaS for site and back office." },
  { lvl: "Level 4", name: "ERP + BIM", text: "Planned quantities from BIM meet actual purchase and spend from ERP." },
  { lvl: "Level 3", name: "MES", text: "Live production data feeds ERP for planning and BIM for the digital twin." },
  { lvl: "Level 2", name: "SCADA / PLC", text: "Supervisory control and data acquisition from running equipment." },
  { lvl: "Level 1", name: "Automation", text: "Scheduled processes and robots take over operator-driven tasks." },
  { lvl: "Level 0", name: "Sensors & actuators", text: "IIoT devices sense the plant and act on commands." },
];

// ── People ───────────────────────────────────────────────────────────────
export const AUTHORS = [
  {
    name: "Subhra Baran Sengupta",
    img: "/images/authors/sb-sengupta.jpg",
    bio: "Over 37 years in design and project engineering of capital projects across power, oil and gas, infrastructure, chemicals, mineral beneficiation and steel. He has led multidisciplinary EPCM and owner's engineering teams and set up engineering organisations.",
    creds: "Mechanical Engineering, IIT Kharagpur (1983) · Post-graduate in Project Engineering · Qualified Cost Accountant",
    links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/subhra-sengupta-6aa3512a/" }],
    email: "sbsengup@yahoo.com",
  },
  {
    name: "Soumen Roy",
    img: "/images/authors/soumen-roy.jpg",
    bio: "Technology, operations and business transformation leader. He introduced drone-based digital photogrammetry and LiDAR in the steel industry, and has brought AI, BI, ML and RPA into operations across industries.",
    creds: "MCA (SMU) · DCE (SCETE) · Six Sigma for Manufacturing · GIS (ESRI) · AI/ML",
    links: [
      { label: "Portfolio", url: PORTFOLIO_URL },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/sowmenroy/" },
    ],
    email: "soumenroy@outlook.com",
  },
];

export const FOREWORD = {
  quote:
    "A first-of-its-kind foundational document for the plant engineering community.",
  name: "Prof. Suman Chakraborty",
  role: "Ex-Dean, Research and Development, Indian Institute of Technology Kharagpur",
};

export const AUDIENCE = [
  { t: "Working professionals", d: "Engineers, designers and managers learning on the job." },
  { t: "EPC and owner teams", d: "Project, engineering and plant teams running capital projects." },
  { t: "Students and academia", d: "As part of a curriculum or research work." },
  { t: "Digital leaders", d: "Anyone planning digitalization from design to operation." },
];

export const SECTORS = ["Oil & gas", "Mining & materials", "Power", "Process plants", "Steel", "Infrastructure"];

export const FAQ = [
  {
    q: "What does the book cover?",
    a: "Nine chapters: fundamentals, workflow and interoperability, modelling and intelligence, customization, plant life cycle set-up, eight digitalization techniques, document management, capital project lifecycle management, and digitalization and automation in operation and maintenance.",
  },
  {
    q: "Is it tied to one software vendor?",
    a: "No. It explains the concepts and workflows, and names tools from several vendors (Autodesk, Bentley, Intergraph, Trimble and others) only as examples.",
  },
  {
    q: "Who is it for?",
    a: "Working professionals in design, engineering, construction and plant operation, and students as part of their curriculum or research.",
  },
  {
    q: "Do I need a background in BIM or AI?",
    a: "No. The book starts from the fundamentals and builds up to digital twins, Industry 4.0, AI, ML and NLP.",
  },
  {
    q: "Where can I buy it?",
    a: "On Amazon in 15 countries, on Flipkart in India, and from the publisher, White Falcon Publishing. ISBN 978-93-49311-76-3.",
  },
  {
    q: "Who wrote the foreword?",
    a: "Prof. Suman Chakraborty, former Dean of Research and Development at IIT Kharagpur.",
  },
];
