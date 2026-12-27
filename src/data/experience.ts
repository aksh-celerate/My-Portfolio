export interface TimelineExperienceEntry {
  id: string;
  index: string;
  year: string;
  dateRange: string;
  shortLabel: string;
  organisation: string;
  role: string;
  division?: string;
  category: string;
  highlights: string[];
  disclaimer?: string;
  accentDark: string;
  accentLight: string;
  glowRgba: string;
}

export const timelineExperiences: TimelineExperienceEntry[] = [
  {
    id: "isro",
    index: "01",
    year: "2026",
    dateRange: "DEC 2026",
    shortLabel: "ISRO",
    organisation: "Indian Space Research Organisation (ISRO)",
    role: "Technical Intern — Propulsion Systems & Test Facilities",
    division: "ISRO Propulsion Complex (IPRC) / Mahendragiri, Tamil Nadu",
    category: "ISRO Internship Programme",
    highlights: [
      "Explored propulsion systems powering India's PSLV and GSLV launch vehicles, covering earth-storable liquid propulsion, Vikas engines, cryogenic upper stages and emerging semi-cryogenic technologies.",
      "Studied engine assembly, rocket stages integration and qualification processes, including turbopump subassemblies, specialised materials, insulation systems and non-destructive testing.",
      "Examined major propulsion test facilities, including the Propulsion Test Stand (PTS), Assembly and Test Stand (ATS), High Altitude Test Facility (HAT), Thrust Chamber Test Facility (TCT) and Semi-Cryogenic Integrated Engine Test Facility (SIET), understanding their roles in cold-flow trials, hot testing, high altitude testing and integrated propulsion evaluation.",
    ],
    accentDark: "#ff7a2f",
    accentLight: "#c2410c",
    glowRgba: "255, 122, 47",
  },
  {
    id: "ford",
    index: "02",
    year: "2026",
    dateRange: "JUN 2026 — AUG 2026",
    shortLabel: "Ford",
    organisation: "Ford Motor Company",
    role: "Product Development Intern — Features Team",
    division: "Global Technology & Business Centre / Ford International Market Group",
    category: "Automotive Internship",
    highlights: [
      "Benchmarked Australian-market Ford Everest and Ford Ranger programs through competitive feature comparisons and customer value assessment.",
      "Supported value engineering and cost considerations with exposure to Interior, Cost Attack, Vehicle Engineering, and Ford Customer Service Division.",
      "Worked on an internal AI-powered natural language search prototype over an internal SharePoint engineering directory.",
    ],
    accentDark: "#e0a93e",
    accentLight: "#9f6c08",
    glowRgba: "224, 169, 62",
  },
  {
    id: "ecokadai",
    index: "03",
    year: "2026",
    dateRange: "JUN 2026 — AUG 2026",
    shortLabel: "EcoKadai",
    organisation: "EcoKadai® — CircularBee Innovation Pvt. Ltd.",
    role: "Market Survey Intern",
    division: "Madurai",
    category: "Product Validation Internship",
    highlights: [
      "Conducted product validation, competitive benchmarking, and field research for a home-compostable biocomposite café cup developed as an alternative to PLA-coated cups, through structured customer interviews and café site visits.",
      "Identified operational challenges, customer requirements, and sustainability needs to inform product positioning.",
    ],
    accentDark: "#34d399",
    accentLight: "#0f7a53",
    glowRgba: "52, 211, 153",
  },
  {
    id: "ashok-leyland",
    index: "04",
    year: "2025",
    dateRange: "SEPT 2025",
    shortLabel: "Ashok Leyland",
    organisation: "Ashok Leyland",
    role: "Mechanical Lead — Consultancy Project",
    division: "H4 & H6 Six-Cylinder Diesel Test Beds",
    category: "Industry Consultancy",
    highlights: [
      "Led an interdisciplinary mechanical and electronics team developing a non-contact acoustic tappet-noise detection approach.",
      "Designed the acrylic enclosure, microphone positioning, mounting bracketry, felt-lined rubber vibration damping, and passive cooling.",
      "Performed engine noise data acquisition and contributed to refining the overall STM32H7 / Raspberry Pi 4 STFT-CNN pipeline.",
    ],
    accentDark: "#eb271c",
    accentLight: "#c81e1e",
    glowRgba: "235, 39, 28",
  },
  {
    id: "gsantck",
    index: "05",
    year: "2025",
    dateRange: "JUN 2025",
    shortLabel: "GSANTCK",
    organisation: "GSANTCK Solutions Pvt. Ltd.",
    role: "Engineering Intern",
    category: "Manufacturing & Retrofit",
    highlights: [
      "Worked on the BOJAY BJ-7800 RF test system retrofit, expanding fixture capacity from 15 ports to 24 ports.",
      "Gained hands-on exposure to CNC clamping, precision machining, mechanical assembly, and quality inspection.",
    ],
    accentDark: "#38bdf8",
    accentLight: "#0369a1",
    glowRgba: "56, 189, 248",
  },
  {
    id: "cem",
    index: "06",
    year: "2025",
    dateRange: "MAY 2025 — JUN 2025",
    shortLabel: "CEM",
    organisation: "Centre for Electric Mobility, SRMIST-KTR",
    role: "Research Intern — EV Thermal Systems",
    category: "EV Research Exposure",
    highlights: [
      "Contributed to studies on advanced electric motor cooling, battery thermal management techniques, and wireless EV charging concepts.",
    ],
    accentDark: "#818cf8",
    accentLight: "#4338ca",
    glowRgba: "129, 140, 248",
  },
  {
    id: "green-enviro",
    index: "07",
    year: "2024",
    dateRange: "JULY 2024",
    shortLabel: "Green Enviro",
    organisation: "Green Enviro Infrastructure Pvt. Ltd.",
    role: "Renewable Energy Site Exposure",
    division: "Kanniyakumari",
    category: "Renewable Energy Exposure",
    highlights: [
      "Site exposure to wind and solar power generation infrastructure and operational workflows in Kanniyakumari.",
    ],
    accentDark: "#2dd4bf",
    accentLight: "#0f766e",
    glowRgba: "45, 212, 191",
  },
  {
    id: "turyaa",
    index: "08",
    year: "2023",
    dateRange: "JAN 2023",
    shortLabel: "Turyaa",
    organisation: "Hotel Turyaa, Chennai",
    role: "Engineering Department Trainee",
    category: "Plant Operations Training",
    highlights: [
      "Hands-on plant exposure across industrial boilers, HVAC, chillers, fire suppression, wastewater treatment, cold storage, electrical distribution, and manpower planning.",
    ],
    accentDark: "#f97316",
    accentLight: "#c2410c",
    glowRgba: "249, 115, 22",
  },
];
