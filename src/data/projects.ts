export type ProjectStatus =
  | "Motorsports Experience"
  | "Industry Collaboration Project"
  | "Software Prototype Concept"
  | "Machine Development"
  | "Ongoing Research";

export interface SpecItem {
  label: string;
  value: string;
}

export interface ProjectBannerConfig {
  src: string;
  canUnmute: boolean;
  label: string;
  objectPosition?: string;
}

export interface ProjectCaseStudy {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  role: string;
  organisation?: string;
  status: ProjectStatus;
  summary: string;
  wins?: string[];
  recognition?: string[];
  bannerVideo?: ProjectBannerConfig;
  tags: string[];
  themeAccent: string;
  themeTint: string;
  overview: string[];
  engineeringWorking: string[];
  developmentValidation: string[];
  technicalStack: { label: string; value: string }[];
  specs: SpecItem[];
  outcomeRecognition: string[];
}

export interface MinorProject {
  number: string;
  title: string;
  category: string;
  status: string;
  description: string;
  tags: string[];
}

export const flagshipProjects: ProjectCaseStudy[] = [
  {
    slug: "formula-kart",
    number: "01",
    title: "Formula Kart Design & Development",
    shortTitle: "Formula Kart Design & Development",
    role: "Technical Head",
    organisation: "Team Falcon Racing",
    status: "Motorsports Experience",
    summary:
      "A Formula-style racing kart developed for national-level student motorsport competitions. The project involved chassis engineering, powertrain integration, vehicle dynamics and track testing.",
    wins: [
      "1st Place – Best Cost Optimum Award, CV Category, FKRC Season 6",
      "1st Place – Best Aesthetic Award, CV Category, FKRC Season 6",
      "All India Rank 18 among 41 IC Karts, FKDC Season 9",
    ],
    recognition: [
      "1st Place — Best Cost Optimum Award (CV), FKRC Season 6",
      "1st Place — Best Aesthetic Award (CV), FKRC Season 6",
      "All India Rank 18 among 41 IC Karts, FKDC Season 9",
    ],
    bannerVideo: {
      src: "/projects/formula-kart.mp4",
      canUnmute: true,
      label: "Formula Kart track footage",
    },
    tags: [
      "SolidWorks",
      "Fusion 360",
      "ANSYS",
      "AISI 1018",
      "Bajaj Pulsar AS150",
      "TIG/MIG Welding",
    ],
    themeAccent: "#e1251b",
    themeTint: "rgba(30, 58, 138, 0.14)",
    overview: [
      "A Formula-style racing kart developed for national-level student motorsport competitions. The project involved chassis engineering, powertrain integration, vehicle dynamics and track testing.",
    ],
    engineeringWorking: [
      "Designed a tubular space-frame chassis using SolidWorks and Fusion 360, with AISI 1018 mild steel as the structural material.",
      "Conducted structural and crash analysis using ANSYS.",
      "Integrated a Bajaj Pulsar AS150 149.5 cc engine, including engine mounting, packaging and drivetrain integration.",
      "Worked on Ackermann steering geometry, final-drive ratios, sprocket selection, braking and carburettor tuning.",
      "Developed an in-house engine-temperature monitoring system with sensor-based data acquisition and a pit-crew interface.",
    ],
    developmentValidation: [
      "The kart progressed through chassis fabrication, subsystem integration and vehicle assembly, with TIG and MIG welding used for the frame.",
      "Track testing helped refine the drivetrain, steering and overall vehicle setup based on observed performance and handling.",
    ],
    technicalStack: [
      { label: "Software & Design", value: "SolidWorks, Fusion 360, ANSYS" },
      { label: "Hardware & Systems", value: "Bajaj Pulsar AS150 engine, sensors, data acquisition" },
      { label: "Materials & Processes", value: "AISI 1018 steel, TIG/MIG welding, fabrication" },
    ],
    specs: [
      { label: "Vehicle Architecture", value: "Tubular space-frame" },
      { label: "Chassis Material", value: "AISI 1018 mild steel" },
      { label: "Engine", value: "Bajaj Pulsar AS150, 149.5 cc" },
      { label: "Maximum Power", value: "16.8 bhp @ 9,500 rpm" },
      { label: "Maximum Torque", value: "13 Nm @ 7,000 rpm" },
    ],
    outcomeRecognition: [],
  },
  {
    slug: "engine-tappet-noise",
    number: "02",
    title: "Acoustic Tappet Noise Detection System for Ashok Leyland H4 & H6 Engines",
    shortTitle: "Acoustic Tappet Noise Detection",
    role: "Mechanical Lead",
    organisation: "Ashok Leyland Consultancy",
    status: "Industry Collaboration Project",
    summary:
      "An industry consultancy project with Ashok Leyland to develop a non-contact acoustic system for identifying tappet noise associated with incorrect valve clearances in H4 and H6 diesel engines. The system uses audio signals and machine learning to distinguish healthy and faulty engine conditions.",
    recognition: ["Ashok Leyland Industry Consultancy Project — H4 & H6 Engines"],
    bannerVideo: {
      src: "/projects/engine-tappet-noise.mp4",
      canUnmute: true,
      label: "Ashok Leyland acoustic tappet noise detection prototype",
    },
    tags: [
      "Python",
      "DSP & STFT",
      "CNN",
      "MEMS Microphones",
      "STM32H7",
      "Raspberry Pi 4",
    ],
    themeAccent: "#64748b",
    themeTint: "rgba(100, 116, 139, 0.14)",
    overview: [
      "An industry consultancy project with Ashok Leyland to develop a non-contact acoustic system for identifying tappet noise associated with incorrect valve clearances in H4 and H6 diesel engines.",
      "The system uses audio signals and machine learning to distinguish healthy and faulty engine conditions.",
    ],
    engineeringWorking: [
      "Designed a 10 mm acrylic enclosure with dedicated microphone mounting and vibration-isolated supports.",
      "Integrated stereo MEMS microphones for acoustic data acquisition, an STM32H7 for data handling and a Raspberry Pi 4 for processing.",
      "Applied digital signal processing, including filtering and Short-Time Fourier Transform (STFT), to convert engine sounds into spectrograms.",
      "Used a Convolutional Neural Network (CNN) to classify engine conditions as Healthy or Faulty.",
    ],
    developmentValidation: [
      "The initial work involved visiting a fleet owner's premises and inspecting approximately 12 Ashok Leyland trucks to understand how incorrect tappet clearances sound in larger diesel engines, beyond the motorcycle engines I was familiar with. This field exposure informed the acoustic detection approach.",
      "The mechanical enclosure and electronic components were subsequently integrated into a prototype intended for acoustic inspection on manufacturing engine test beds.",
    ],
    technicalStack: [
      { label: "Software & Processing", value: "Python, DSP, STFT, CNN" },
      { label: "Hardware & Systems", value: "MEMS microphones, STM32H7, Raspberry Pi 4" },
      { label: "Materials & Fabrication", value: "Acrylic enclosure, rubber damping pads" },
    ],
    specs: [
      { label: "Application", value: "Tappet noise detection" },
      { label: "Target Engines", value: "Ashok Leyland H4 and H6" },
      { label: "Initial Field Study", value: "Approximately 12 trucks" },
      { label: "Detection Method", value: "Non-contact acoustic monitoring" },
      { label: "Classification", value: "CNN-based Healthy / Faulty" },
      { label: "Enclosure", value: "10 mm acrylic" },
    ],
    outcomeRecognition: [],
  },
  {
    slug: "intelli-speed-limiter",
    number: "03",
    title: "Intelli-Speed Limiter",
    shortTitle: "Intelli-Speed Limiter",
    role: "Project Developer",
    organisation: "IEEE YESIST12 2025",
    status: "Software Prototype Concept",
    summary:
      "An AI-based vehicle speed regulation concept that identifies road speed limits through multiple sensing methods and translates them into vehicle speed restrictions. The project explores an alternative to conventional overspeed alerts through intelligent speed regulation.",
    wins: [
      "2nd Place – Ideathon 2024, Panimalar Engineering College",
      "International Finalist – IEEE YESIST12 2025, with the finale held in Malaysia",
    ],
    recognition: [
      "2nd Place — Ideathon 2024, Panimalar Engineering College",
      "International Finalist — IEEE YESIST12 2025 (Malaysia)",
    ],
    bannerVideo: {
      src: "/projects/intelli-speed-limiter.mp4",
      canUnmute: false,
      label: "Intelli-Speed Limiter demonstration banner",
    },
    tags: [
      "Python",
      "OpenCV",
      "CNN",
      "GTSRB",
      "MATLAB",
      "TCP Sockets",
    ],
    themeAccent: "#0284c7",
    themeTint: "rgba(2, 132, 199, 0.12)",
    overview: [
      "An AI-based vehicle speed regulation concept that identifies road speed limits through multiple sensing methods and translates them into vehicle speed restrictions.",
      "The project explores an alternative to conventional overspeed alerts through intelligent speed regulation.",
    ],
    engineeringWorking: [
      "Developed a CNN-based traffic sign classifier using the German Traffic Sign Recognition Benchmark (GTSRB) dataset and OpenCV.",
      "Designed a multi-sensor architecture combining Computer Vision, RFID and GPS-based speed limit identification.",
      "Explored rain sensing and road-gradient inputs for adaptive speed regulation.",
      "Developed a MATLAB vehicle-control simulation covering throttle input, speed limits and speed enforcement.",
      "Established TCP socket communication between Python-based image recognition and MATLAB for software-in-the-loop testing.",
      "Explored potential vehicle ECU integration through manufacturer-specific control interfaces.",
    ],
    developmentValidation: [
      "The computer vision model was connected to the MATLAB simulation through TCP sockets, allowing detected speed limits to influence the simulated vehicle-control logic.",
      "Alternative sensing methods and provisions for different vehicle categories were also explored. Physical vehicle-level ECU integration was not part of the completed prototype.",
    ],
    technicalStack: [
      { label: "Software & Development", value: "Python, OpenCV, CNN, MATLAB" },
      { label: "Hardware & Systems", value: "Camera input, proposed RFID/GPS inputs, rain sensor and inclinometer provisions" },
      { label: "Communication & Integration", value: "TCP sockets, software-in-the-loop simulation" },
    ],
    specs: [
      { label: "Application", value: "Intelligent speed regulation" },
      { label: "Recognition", value: "CNN-based traffic sign classification" },
      { label: "Dataset", value: "GTSRB" },
      { label: "Simulation", value: "MATLAB" },
      { label: "Communication", value: "TCP sockets" },
      { label: "Alternative Inputs", value: "RFID and GPS" },
      { label: "Development Status", value: "Software-in-the-loop prototype" },
    ],
    outcomeRecognition: [],
  },
  {
    slug: "flexural-fatigue-rig",
    number: "04",
    title: "Flexural Fatigue Testing Rig for FRP Composite Beams",
    shortTitle: "Flexural Fatigue Testing Rig",
    role: "Machine Design & Development",
    status: "Machine Development",
    summary:
      "A mechanical testing rig developed to investigate the fatigue behaviour of fibre-reinforced polymer (FRP) composites under repeated flexural loading. The setup uses a cantilever arrangement to apply cyclic deflection to composite specimens.",
    bannerVideo: {
      src: "/projects/flexural-fatigue-rig.mp4",
      canUnmute: false,
      label: "Flexural fatigue testing rig motion banner",
      objectPosition: "50% 66%",
    },
    tags: [
      "Machine Design",
      "Cantilever Bending",
      "0.5 HP AC Motor",
      "Lovejoy Coupling",
      "Helical Gearbox",
      "Crank Mechanism",
    ],
    themeAccent: "#94a3b8",
    themeTint: "rgba(148, 163, 184, 0.1)",
    overview: [
      "A mechanical testing rig developed to investigate the fatigue behaviour of fibre-reinforced polymer (FRP) composites under repeated flexural loading.",
      "The setup uses a cantilever arrangement to apply cyclic deflection to composite specimens.",
    ],
    engineeringWorking: [
      "Developed a mechanical power unit incorporating an AC motor, Lovejoy coupling, helical gearbox, shafts and flywheel.",
      "Used an eccentric crank and connecting rod mechanism to convert rotary motion into cyclic specimen deflection.",
      "Designed the specimen mounting arrangement to support cantilever-type bending tests.",
      "Incorporated RPM and revolution counters to monitor operating speed and accumulated cycles.",
    ],
    developmentValidation: [
      "The rig was developed around a 0.5 HP, 1,500 RPM AC induction motor. Its mechanical assembly and power transmission system provide the rotary input for the cyclic loading mechanism.",
      "The setup serves as a laboratory platform for comparative composite fatigue testing.",
    ],
    technicalStack: [
      { label: "Software & Design", value: "Engineering drawings, 3D modelling, mechanical calculations" },
      { label: "Hardware & Systems", value: "AC motor, Lovejoy coupling, helical gearbox, flywheel, cycle counters" },
      { label: "Materials & Fabrication", value: "Mild steel, EN8, EN24, EN31, bearings and machined components" },
    ],
    specs: [
      { label: "Application", value: "FRP composite fatigue testing" },
      { label: "Test Arrangement", value: "Cantilever flexural loading" },
      { label: "Loading Mechanism", value: "Eccentric crank and connecting rod" },
      { label: "Motor", value: "0.5 HP AC induction motor" },
      { label: "Motor Speed", value: "1,500 RPM" },
      { label: "Power Transmission", value: "Lovejoy coupling and helical gears" },
      { label: "Monitoring", value: "RPM and revolution counting" },
    ],
    outcomeRecognition: [
      "Developed a functional mechanical test-rig platform for repeated flexural loading. The setup provides a basis for investigating fatigue life and comparing the behaviour of different composite specimens.",
    ],
  },
  {
    slug: "ev-composite-battery",
    number: "05",
    title: "Self-Sensing E-Glass/Epoxy Composite for EV Battery Underbody Protection",
    shortTitle: "EV Battery Composite Protection",
    role: "Undergraduate Researcher",
    status: "Ongoing Research",
    summary:
      "A research project investigating graphene-modified E-glass/epoxy composites for potential use in EV battery-pack underbody protection. The study explores whether changes in electrical resistance can indicate progressive damage during flexural fatigue.",
    tags: [
      "E-Glass Fibre",
      "Epoxy Resin",
      "Graphene Nanoplatelets",
      "Vacuum Bagging",
      "FCR Self-Sensing",
    ],
    themeAccent: "#d93829",
    themeTint: "rgba(217, 56, 41, 0.1)",
    overview: [
      "A research project investigating graphene-modified E-glass/epoxy composites for potential use in EV battery-pack underbody protection.",
      "The study explores whether changes in electrical resistance can indicate progressive damage during flexural fatigue.",
    ],
    engineeringWorking: [
      "Developed a composite material approach using woven E-glass fibre, epoxy resin and Graphene Nanoplatelets (GNPs).",
      "Uses graphene as a conductive filler to introduce potential electrical self-sensing behaviour.",
      "Compares neat E-glass/epoxy laminates with GNP-modified laminates.",
      "Uses vacuum bagging as the proposed fabrication method.",
      "Investigates resistance changes during mechanical deformation and fatigue, using Fractional Change in Resistance (FCR) as a measurement parameter.",
    ],
    developmentValidation: [
      "The experimental plan includes composite fabrication, static flexural characterisation and cyclic fatigue testing using a cantilever-type rig.",
      "Electrical resistance is intended to be measured at predefined intervals using a handheld multimeter. The research is ongoing, with experimental results and comparisons pending.",
    ],
    technicalStack: [
      { label: "Software & Analysis", value: "Experimental data processing, resistance calculations, comparative plotting" },
      { label: "Hardware & Testing", value: "Vacuum-bagging setup, Universal Testing Machine, fatigue rig, multimeter" },
      { label: "Materials & Fabrication", value: "E-glass fibre, epoxy resin, Graphene Nanoplatelets, vacuum-bagging consumables" },
    ],
    specs: [
      { label: "Application", value: "EV battery underbody protection" },
      { label: "Composite", value: "E-glass fibre / epoxy" },
      { label: "Conductive Additive", value: "Graphene Nanoplatelets" },
      { label: "Fabrication", value: "Vacuum bagging" },
      { label: "Mechanical Testing", value: "Static and cyclic flexural testing" },
      { label: "Electrical Measurement", value: "Discrete resistance readings" },
      { label: "Analysis Parameter", value: "Fractional Change in Resistance (FCR)" },
      { label: "Current Status", value: "Research in progress" },
    ],
    outcomeRecognition: [
      "The project establishes an experimental approach to studying the relationship between graphene incorporation, composite fatigue behaviour and electrical resistance changes. Its intended application is low-cost damage monitoring in protective automotive composite structures.",
    ],
  },
];

export const otherProjects: MinorProject[] = [
  {
    number: "06",
    title: "Recycled-Glass High-Albedo Solar PV Ground Tile",
    category: "Sustainable Energy Concept",
    status: "Concept Exploration",
    description:
      "Concept using recycled glass in high-albedo ground tiles to increase diffuse ground-reflected irradiance onto solar PV arrays.",
    tags: [],
  },
  {
    number: "07",
    title: "FreshPod Improved Onion Storage Concept",
    category: "Thermal & Moisture Design",
    status: "Concept Design",
    description:
      "Post-harvest onion preservation concept combining Phase Change Material (PCM) thermal buffering with moisture management.",
    tags: [],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return flagshipProjects.find((p) => p.slug === slug);
}
