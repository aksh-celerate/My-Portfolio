export interface ProfileConfig {
  name: string;
  role: string;
  tagline: string;
  disciplines: string[];
  aboutParagraphs: string[];
  whatIDoPillars: {
    index: string;
    title: string;
    detail: string;
  }[];
  directionPillars: {
    index: string;
    title: string;
    detail: string;
  }[];
  technicalProfile: string[];
  contact: {
    headline: string;
    availabilityNote: string;
    email: string;
    linkedinUrl: string;
    githubUrl: string | null;
    resumeUrl: string;
  };
}

export const profile: ProfileConfig = {
  name: "AKSHAY P. RAJ",
  role: "MECHANICAL ENGINEER",
  tagline: "Engineering ideas into tested, practical solutions.",
  disciplines: [
    "Automotive Engineering",
    "Product Development",
    "Research & Technology",
  ],
  aboutParagraphs: [
    "A Mechanical Engineer interested in how things are designed, developed and made better, from the first concept to the finished product.",
    "My interests span product development, process engineering, value engineering, design, testing and continuous improvement, with a focus on finding practical solutions to real engineering challenges.",
    "Automotive engineering is where much of my curiosity lies, particularly in vehicle development, performance and the engineering decisions behind every component and system.",
    "Through projects and industry experience, I've had the opportunity to work across design, fabrication, testing and technical research, learning to look at problems from both an engineering and practical perspective.",
    "Outside the technical side, I'm an automotive enthusiast who enjoys driving, exploring different vehicles and sharing my thoughts through automotive journalism.",
  ],
  whatIDoPillars: [
    {
      index: "01",
      title: "Vehicle & Chassis Engineering",
      detail:
        "Tubular space-frame design (AISI 1018), ANSYS structural and crash simulation, Ackermann steering calibration, and powertrain/drivetrain packaging.",
    },
    {
      index: "02",
      title: "Product Development & Testing",
      detail:
        "Automotive feature benchmarking, value engineering, non-contact acoustic enclosure design for diesel test beds, and cyclic mechanical test rigs.",
    },
    {
      index: "03",
      title: "Mechanical–Software Integration",
      detail:
        "Connecting physical hardware with Python computer vision, MATLAB control simulations, acoustic signal pipelines, and engineering information retrieval prototypes.",
    },
  ],
  directionPillars: [
    {
      index: "01",
      title: "Automotive R&D & Vehicle Systems",
      detail:
        "Pursuing product development, vehicle engineering, and validation roles where mechanical packaging, testing, and data converge.",
    },
    {
      index: "02",
      title: "Self-Sensing EV Composite Research",
      detail:
        "Investigating flat E-glass/epoxy laminates modified with graphene for electrical conductivity and structural health-monitoring potential in EV battery enclosures.",
    },
    {
      index: "03",
      title: "CTO Roadmap — Shuddh / The Invincible Fire",
      detail:
        "Commencing April 2026: steering technology architecture across waste-management hardware, IoT telemetry, embedded automation, and rapid prototyping.",
    },
  ],
  technicalProfile: [
    "Mechanical Engineering",
    "Modern Mobility Systems",
    "Data Science (IITM)",
    "Automotive Product Development",
    "Vehicle Engineering",
    "Applied R&D",
  ],
  contact: {
    headline: "LET'S BUILD SOMETHING THAT MOVES.",
    availabilityNote:
      "Drawn to automotive R&D, product development and vehicle engineering. But I’m not limiting the road ahead to one industry. If there’s an interesting problem to solve, I’m always up for building the technology and engineering behind the solution.",
    email: "akshaypraj2005@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/akshay-p-raj/",
    githubUrl: null,
    resumeUrl: "/Akshay-P-Raj-CV.pdf",
  },
};
