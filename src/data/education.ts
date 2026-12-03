export interface EducationItem {
  id: string;
  institution: string;
  credential: string;
  period: string;
  metrics?: string;
  notes: string[];
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  context: string;
  category: string;
  yearOrEvent: string;
}

export interface PublicationItem {
  index: string;
  type: "Published Research" | "Conference Presentation";
  title: string;
  venue: string;
  identifier?: string;
  url?: string;
}

export const educationList: EducationItem[] = [
  {
    id: "panimalar",
    institution: "Panimalar Engineering College",
    credential: "B.E. Mechanical Engineering (Honours in Modern Mobility Systems)",
    period: "2023 – 2027",
    metrics: "CGPA: 9.24",
    notes: [
      "Consecutive Mechanical Engineering Department End-Semester Rank Holder (Semesters 1–4).",
    ],
  },
  {
    id: "iitm",
    institution: "Indian Institute of Technology Madras (IIT Madras)",
    credential: "BS in Data Science and Applications",
    period: "2023 – Ongoing",
    notes: [
      "Parallel degree programme pairing statistical modelling and programming with mechanical engineering.",
    ],
  },
  {
    id: "cadd",
    institution: "CADD Centre, Velachery",
    credential: "Executive Diploma in Product Design",
    period: "2024",
    notes: ["Applied CAD modelling, surfacing, and engineering drafting."],
  },
  {
    id: "csc",
    institution: "CSC Computer Education Pvt. Ltd.",
    credential: "Honours Diploma in Computer Applications",
    period: "2023 – 2024",
    metrics: "Grade A",
    notes: ["Foundational programming and software systems."],
  },
];

export const achievementsList: AchievementItem[] = [
  {
    id: "yesist12",
    index: "01",
    title: "IEEE YESIST12 2025 International Finalist",
    context: "Intelli-Speed Limiter — National University of Malaysia (UKM), Selangor",
    category: "International Finalist",
    yearOrEvent: "2025",
  },
  {
    id: "ideathon-2024",
    index: "02",
    title: "IDEATHON 2024 — Runner-Up",
    context:
      "Demonstrated the initial version of Intelli-Speed Limiter at IDEATHON 2024, conducted by Panimalar Engineering College",
    category: "Innovation Competition",
    yearOrEvent: "2024",
  },
  {
    id: "fkrc-cost",
    index: "03",
    title: "Best Cost Optimum Award — 1st Place",
    context: "CV Category, Formula Kart Racing Championship (Team Falcon Racing)",
    category: "National Motorsport",
    yearOrEvent: "FKRC Season 6",
  },
  {
    id: "fkrc-aesthetic",
    index: "04",
    title: "Best Aesthetic Award — 1st Place",
    context: "CV Category, Formula Kart Racing Championship (Team Falcon Racing)",
    category: "National Motorsport",
    yearOrEvent: "FKRC Season 6",
  },
  {
    id: "fkdc-rank",
    index: "05",
    title: "All India Rank 18 among 41 IC Karts",
    context:
      "Overall national championship standing evaluated across vehicle design, cost, technical inspection, and dynamic track performance at Kari Motor Speedway (Team Falcon Racing)",
    category: "National Motorsport",
    yearOrEvent: "FKDC Season 9",
  },
  {
    id: "academic-rank",
    index: "06",
    title: "Consecutive Department Rank Holder (Semesters 1–4)",
    context:
      "B.E. Mechanical Engineering (Honours in Modern Mobility Systems), Panimalar Engineering College (CGPA: 9.24)",
    category: "Academic Merit",
    yearOrEvent: "2023 – 2024",
  },
];

export const publicationsList: PublicationItem[] = [
  {
    index: "01",
    type: "Published Research",
    title:
      "Finite Element Analysis of Impeller Manufactured by FDM 3D Printer Using PLA Material",
    venue: "PECMACT 8th International Conference-2025, Panimalar Engineering College",
    identifier: "E-ISSN 2348-1269 / P-ISSN 2349-5138",
    url: "http://ijrar.org/viewfull.php?&p_id=IJRAR1EGP047",
  },
  {
    index: "02",
    type: "Published Research",
    title:
      "A Study on Contribution of Electric Vehicles in Clean India Campaign and Its Sustainability & Eco-friendliness",
    venue: "National Seminar-2024, Institute of Hotel Management & Catering Technology, Chennai",
    identifier: "ISBN 978-81-968444-1-7",
    url: "https://www.researchgate.net/publication/392316237?channel=doi&linkId=683d38e56b5a287c3048ac99&showFulltext=true",
  },
  {
    index: "03",
    type: "Conference Presentation",
    title:
      "Thermal Management of PMSM Motors: A Comprehensive Study on Cooling Techniques and Coolant Optimisation",
    venue: "4th International Conference ICAIIMS, SRMIST-Ramapuram",
  },
  {
    index: "04",
    type: "Conference Presentation",
    title:
      "Study on Customer's Perception on Electric Vehicles and an Application to Eradicate Range Anxiety",
    venue: "All-India Research Scholar Summit-2024, IIT Madras",
  },
];
