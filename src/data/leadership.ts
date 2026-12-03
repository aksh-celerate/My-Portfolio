export interface InitiativeLink {
  label: string;
  href: string;
  platform: "medium" | "youtube" | "instagram";
}

export interface InitiativeManualEntry {
  id: string;
  pageNumber: string;
  title: string;
  role: string;
  description: string;
  links?: InitiativeLink[];
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
}

export const initiativeManualPages: InitiativeManualEntry[] = [
  {
    id: "pistons-autopedia",
    pageNumber: "01",
    title: "Pistons Autopedia",
    role: "Founder & CEO",
    description:
      "I run an automotive journalism platform centred on first-hand vehicle experiences. I get behind the wheel of cars and motorcycles, explore how they perform in the real world, and turn those experiences into reviews and automotive stories.",
    links: [
      {
        label: "Pistons Autopedia",
        href: "https://medium.com/@pistonsautopedia",
        platform: "medium",
      },
      {
        label: "YouTube",
        href: "https://www.youtube.com/@PistonsAutoPedia",
        platform: "youtube",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/pistons.autopedia/",
        platform: "instagram",
      },
    ],
    image: "/initiatives/01-pistons.jpg",
    imageAlt: "Akshay P. Raj riding motorcycle on track for Pistons Autopedia review",
    imagePosition: "50% 62%",
  },
  {
    id: "aicte-idealab",
    pageNumber: "02",
    title: "AICTE IDEA Lab",
    role: "Technical Instructor & Student Ambassador",
    description:
      "I work with students from different institutions, introducing them to the tools and processes behind product development. My training covers Fusion 360, additive manufacturing, CNC routing, CNC milling, lathe operations and laser engraving. I also guide students through CAD modelling, prototyping and fabrication as they develop their own product ideas.",
    image: "/initiatives/02-idea-lab.jpg",
    imageAlt: "Akshay P. Raj instructing students at AICTE IDEA Lab",
  },
  {
    id: "falcon-racing",
    pageNumber: "03",
    title: "Team Falcon Racing",
    role: "Technical Head",
    description:
      "I lead the technical development of our Formula Kart, working across chassis design, powertrain integration, vehicle packaging, fabrication and testing. My work involves SolidWorks, Fusion 360 and ANSYS, alongside drivetrain development, steering geometry, braking systems and vehicle calibration. Under my technical leadership, the team secured two first-place awards at FKRC Season 6.",
    image: "/initiatives/03-falcon-kart.jpg",
    imageAlt: "Akshay P. Raj driving the Team Falcon Racing Formula Kart 2606CV1504 on race day",
  },
  {
    id: "drone-club",
    pageNumber: "04",
    title: "Drone Club - Panimalar Engineering College",
    role: "",
    description:
      "I founded the club around a simple interest: building and understanding drones. I have built a functional drone and conduct practical sessions on drone construction, component selection, assembly and the fundamentals of UAV technology.",
    image: "/initiatives/04-drone-club.jpg",
    imageAlt:
      "Akshay P. Raj wiring and calibrating a custom quadcopter drone build",
    imagePosition: "50% 24%",
  },
  {
    id: "the-invincible-fire",
    pageNumber: "05",
    title: "The Invincible Fire",
    role: "Chief Technology Officer",
    description:
      "I lead the technology direction and engineering roadmap for SHUDDH, a sustainability initiative focused on intelligent waste management. My role spans product architecture, hardware, IoT, sensing and automation, with a focus on developing early-stage prototypes, validating technical concepts and establishing engineering workflows for scalable solutions.",
    image: "/initiatives/05-invincible-fire.jpg",
    imageAlt: "Akshay P. Raj inspecting industrial waste processing machinery for The Invincible Fire",
  },
  {
    id: "sanghamitra-ventures",
    pageNumber: "06",
    title: "Sanghamitra Ventures",
    role: "Technology & Engineering",
    description:
      "I handle the technical side of the venture, working on technology-driven solutions to practical problems. My involvement includes exploring concepts, identifying suitable technologies and developing technical approaches that can be translated into working solutions.",
    image: "/initiatives/06-sanghamitra.jpg",
    imageAlt: "Akshay P. Raj working on engineering systems and technical software for Sanghamitra Ventures",
  },
  {
    id: "enfuse",
    pageNumber: "07",
    title: "ENFUSE | Energy and Fuel Users Association of India",
    role: "Student Chapter Coordinator",
    description:
      "I coordinate the ENFUSE student chapter at Panimalar Engineering College, bringing students into conversations around industrial energy efficiency, energy conservation and fuel utilisation. I work on initiatives that connect students with practical aspects of energy management and responsible resource use.",
    image: "/initiatives/07-enfuse.jpg",
    imageAlt: "Akshay P. Raj speaking at the ENFUSE Student Chapter podium",
  },
];
