export const COMPANY_INFO = {
  name: "ADYANT BUILDTECH LLP",
  displayName: "Adyant Buildtech LLP",
  tagline: "Civil Engineering · Infrastructure · Design",
  description:
    "Multidisciplinary Civil Engineering, Topographical Surveying, Infrastructure Execution & CAD Design Consultancy.",
  email: "info@adyantbuildtech.in",
  phone: "+91 8884878449",
  phoneRaw: "+918884878449",
  shortAddress: "Ganeshpuram Colony, 1513, Tikamgarh-472001, Madhya Pradesh",
  fullAddress:
    "C/o Anant Pandey, Building No. 18, Ward No. 18, Kuvarpura Road, Ganeshpuram Colony, Tikamgarh, DIST: Tikamgarh, Madhya Pradesh - 472001",
  llpId: "ADD-1941",
  gst: "23ACQFA4322H1ZL",
  pan: "ACQFA4322H",
  tan: "BPLA21961C",
  directors: [
    {
      name: "Amandeep Singh",
      role: "Designated Partner",
      email: "mailadsingh@gmail.com",
      phone: "+91 8073278750",
    },
    {
      name: "Kanhaiya Lal Suthar",
      role: "Designated Partner",
      email: "sutharkanhaiya10@gmail.com",
      phone: "+91 8884361449",
    },
  ],
};

export interface Discipline {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  standards: string[];
}

export const DISCIPLINES: Discipline[] = [
  {
    id: "survey",
    code: "01",
    title: "Topographical & DGPS Survey",
    shortTitle: "Survey",
    summary:
      "High-precision Total Station, DGPS, and drone-assisted contour mapping for greenfield, brownfield, and linear infrastructure corridors.",
    deliverables: [
      "Digital Elevation Models (DEM) & Contour Maps",
      "Right-of-Way (ROW) & Boundary Demarcation",
      "L-Section & Cross-Section Profiles",
      "Utility & Existing Asset Mapping",
    ],
    standards: ["IRC:SP:19", "IS 15622", "Survey of India Datum"],
  },
  {
    id: "architecture",
    code: "02",
    title: "Architectural & Master Planning",
    shortTitle: "Architecture",
    summary:
      "Functional, climate-responsive architectural planning for institutional, commercial, industrial, and residential developments.",
    deliverables: [
      "Concept Masterplans & Site Zoning",
      "Working Drawings & Elevation Detailing",
      "3D Massing & Spatial Optimization",
      "NBC & Local Bye-Law Compliance",
    ],
    standards: ["NBC 2016", "ECBC", "IGBC Guidelines"],
  },
  {
    id: "structural",
    code: "03",
    title: "Structural Engineering & Analysis",
    shortTitle: "Structural",
    summary:
      "Seismic-resistant RCC and steel structural design engineered for safety, constructability, and material economy.",
    deliverables: [
      "STAAD.Pro & ETABS 3D Structural Modeling",
      "Foundation, Retaining Wall & Substructure Design",
      "Bar Bending Schedules (BBS) & Fabrication Drawings",
      "Structural Stability & Proof-Checking Reports",
    ],
    standards: ["IS 456", "IS 1893", "IS 800", "IS 13920"],
  },
  {
    id: "roads",
    code: "04",
    title: "Highways, Roads & Bridges",
    shortTitle: "Roads & Bridges",
    summary:
      "Geometric design, pavement engineering, and cross-drainage structures for urban roads, state highways, and rural connectivity.",
    deliverables: [
      "Horizontal & Vertical Alignment Design",
      "Flexible & Rigid Pavement Design (BBD / FWD)",
      "Culverts, Minor Bridges & Retaining Structures",
      "Road Safety Audits & Junction Improvements",
    ],
    standards: ["IRC:37", "IRC:58", "IRC:73", "MoRTH Specs"],
  },
  {
    id: "water",
    code: "05",
    title: "Water Supply, Drainage & Hydrology",
    shortTitle: "Water & Drainage",
    summary:
      "End-to-end hydraulic network design, overhead tanks (OHT), stormwater drainage, and Jal Jeevan Mission / AMRUT-grade DPRs.",
    deliverables: [
      "WaterGEMS / EPANET Distribution Modeling",
      "Overhead Service Reservoirs (OHT) & Pump Houses",
      "Stormwater Drainage & Rainwater Harvesting",
      "Detailed Project Reports (DPR) & BOQs",
    ],
    standards: ["CPHEEO Manual", "IS 3370", "IS 1172"],
  },
  {
    id: "solar",
    code: "06",
    title: "Solar & Renewable Infrastructure",
    shortTitle: "Solar & Energy",
    summary:
      "Civil, structural, and site-grading engineering for utility-scale solar parks, rooftop arrays, and substation foundations.",
    deliverables: [
      "Module Mounting Structure (MMS) Design",
      "Geotechnical & Pile Foundation Engineering",
      "Site Grading, Drainage & Internal Roads",
      "Inverter Room & Transformer Yard Civil Works",
    ],
    standards: ["IS 875 (Wind)", "IEC 61215", "MNRE Norms"],
  },
  {
    id: "cad",
    code: "07",
    title: "CAD, BIM & Tender Documentation",
    shortTitle: "CAD & DPR",
    summary:
      "Precision AutoCAD drafting, quantity surveying, rate analysis, and tender-ready technical documentation.",
    deliverables: [
      "GFC (Good for Construction) Drawing Sets",
      "Detailed BOQ, SOR & Rate Analysis",
      "As-Built Documentation & GIS Integration",
      "Tender Evaluation & Technical Bid Support",
    ],
    standards: ["CPWD DSR", "MP PWD SOR", "ISO 19650"],
  },
];

export const WORKFLOW_PHASES = [
  {
    step: "01",
    title: "Site Survey & Feasibility",
    duration: "Week 1–2",
    description:
      "DGPS/Total Station topographical survey, geotechnical investigation, and site constraints mapping.",
  },
  {
    step: "02",
    title: "Concept & Hydraulic / Structural Modeling",
    duration: "Week 2–4",
    description:
      "3D structural analysis, hydraulic network simulation, alignment optimization, and preliminary BOQ.",
  },
  {
    step: "03",
    title: "Detailed Engineering & GFC Drawings",
    duration: "Week 4–6",
    description:
      "Code-compliant working drawings, Bar Bending Schedules, tender specifications, and DPR finalization.",
  },
  {
    step: "04",
    title: "Execution Support & QA/QC",
    duration: "Ongoing",
    description:
      "Periodic site supervision, RFI resolution, quality audit checks, and as-built certification.",
  },
];
