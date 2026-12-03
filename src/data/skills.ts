export type CarPlayToolId =
  | "solidworks"
  | "catia"
  | "fusion360"
  | "autocad"
  | "ansys"
  | "java"
  | "python"
  | "cnctrain"
  | "cura"
  | "artcam"
  | "plotbot";

export interface CarPlayToolItem {
  id: CarPlayToolId;
  name: string;
  subtitle?: string;
  context: string;
  badgeText: string;
}

export interface CarPlayCategory {
  id: string;
  title: string;
  items: CarPlayToolItem[];
}

export const carPlayCategories: CarPlayCategory[] = [
  {
    id: "cad",
    title: "CAD & 3D Modelling",
    items: [
      {
        id: "solidworks",
        name: "SolidWorks",
        context:
          "3D tubular space-frame chassis design, assemblies, and Ashok Leyland acoustic enclosure modelling.",
        badgeText: "3D CAD // ASSEMBLIES",
      },
      {
        id: "catia",
        name: "CATIA V5",
        context:
          "Parametric product modelling, surface geometry, and executive product-design coursework.",
        badgeText: "SURFACING // V5",
      },
      {
        id: "fusion360",
        name: "Fusion 360",
        context:
          "Parametric mechanical design, Formula Kart packaging, and AICTE IDEA Lab hands-on training.",
        badgeText: "PARAMETRIC // IDEA LAB",
      },
      {
        id: "autocad",
        name: "AutoCAD",
        context:
          "2D orthographic drafting, shop-floor fabrication layouts, and engineering schematics.",
        badgeText: "2D DRAFTING // SHEETS",
      },
    ],
  },
  {
    id: "simulation",
    title: "Simulation & Analysis",
    items: [
      {
        id: "ansys",
        name: "ANSYS",
        context:
          "Structural stiffness, frontal/rear crashworthiness, and finite element analysis validation.",
        badgeText: "FEA // CRASH & STRUCTURAL",
      },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    items: [
      {
        id: "java",
        name: "Java",
        context:
          "Object-oriented programming fundamentals and structured software development.",
        badgeText: "OOP // CORE JAVA",
      },
      {
        id: "python",
        name: "Python",
        context:
          "Computer vision pipelines (Intelli-Speed GTSRB), acoustic DAQ processing, and IITM data workflows.",
        badgeText: "CV // DATA & SCRIPTS",
      },
    ],
  },
  {
    id: "manufacturing",
    title: "Manufacturing & Prototyping",
    items: [
      {
        id: "cnctrain",
        name: "CNCTrain",
        subtitle: "For Lathe and Milling",
        context:
          "Lathe turning, multi-axis milling toolpaths, CNC clamping, and precision machining workflows.",
        badgeText: "LATHE & MILLING",
      },
      {
        id: "cura",
        name: "Ultimaker Cura",
        subtitle: "For Additive Manufacturing",
        context:
          "FDM slicing profiles, infill/support optimisation, and rapid prototyping in AICTE IDEA Lab.",
        badgeText: "ADDITIVE MFG",
      },
      {
        id: "artcam",
        name: "ArtCAM",
        subtitle: "For CNC Router",
        context:
          "2.5D/3D CNC router toolpath preparation, contour routing, and relief machining setup.",
        badgeText: "CNC ROUTER",
      },
      {
        id: "plotbot",
        name: "PlotBot",
        subtitle: "For Laser Engraving",
        context:
          "Laser engraving paths, kerf/power calibration, and sheet cutting for prototypes and brackets.",
        badgeText: "LASER ENGRAVING",
      },
    ],
  },
];
