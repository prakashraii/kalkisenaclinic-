export type TabId = "who-we-are" | "our-mission" | "our-vision";

export type TextPanelContent = {
  title: string;
  intro: string[];
  bullets: string[];
  quote: string;
  theme: "light" | "dark";
};

export type TeamMember = {
  id: string;
  name: string;
  displayName?: string;
  role?: string;
  image: string;
  bio: string;
};

export const tabs: { id: TabId; label: string }[] = [
  { id: "who-we-are", label: "Who we are" },
  { id: "our-mission", label: "Our Mission" },
  { id: "our-vision", label: "Our Vision" },
];

export const staticQuote = "See a doctor first. Protect antibiotics for the next generation.";

export const MISSION_VISION_PANEL_MIN_HEIGHT = "min-h-[10px]";

export const whoWeAreParagraphs = [
  "Kalki Sena Clinic offers free OPD consultations to 3 crore Nepalis through the Kalki Sena Drive app and our book-and-T-shirt membership.",
  "Clinics receive 100% of Drive profits to pay doctors, so consultations stay free and antibiotics are used only with a prescription.",
];

export const teamMembers: TeamMember[] = [
  {
    id: "ajay-mishra",
    name: "Dr. Ajay Mishra",
    role: "Senior Vice Chairman",
    image: "/images/team-ajay-mishra.png",
    bio: "Dr. Ajay Mishra guides clinical leadership so families see a doctor before they turn to antibiotics, and so participating clinics can keep consultations free.",
  },
  {
    id: "awadhesh-sah",
    name: "Dr. Awadhesh Sah",
    role: "Vice Chairman",
    image: "/images/team-awadhesh-sah.png",
    bio: "Dr. Awadhesh Sah helps make a doctor the first stop for people who think they need antibiotics, and keeps that visit within reach.",
  },
  {
    id: "pancha-kumari-manandhar",
    name: "Dr. Pancha Kumari Manandhar",
    role: "Vice Chair Main",
    image: "/images/team-pancha-kumari.png",
    bio: "Dr. Pancha Kumari Manandhar, Vice Chair Main, supports free outpatient care and clear guidance so antibiotics are used only when a doctor prescribes them.",
  },
];

export const missionPanel: TextPanelContent = {
  title: "Our Mission",
  intro: [
    "Make the doctor the first point of contact—not the pharmacy—for people who think they need antibiotics.",
    "By making OPD consultation accessible, Kalki Sena Drive aims to remove one major reason people buy antibiotics directly from pharmacies: the cost and inconvenience of seeing a doctor first.",
    "WHO identifies inappropriate use and overuse of antibiotics as major drivers of antimicrobial resistance and emphasizes appropriate diagnosis, antibiotic selection, dose, and treatment duration.",
  ],
  bullets: [
    "Ride with Kalki Sena Drive.",
    "Get access to doctors.",
    "Use antibiotics only when medically appropriate.",
  ],
  quote: "Help protect antibiotics for the next generation.",
  theme: "light",
};

export const visionPanel: TextPanelContent = {
  title: "Our Vision",
  intro: [
    "A Nepal where 3 crore people can access doctors without worrying about consultation fees, where doctors are sustainably supported, and where responsible antibiotic use helps protect future generations from antimicrobial resistance and a post-antibiotic era.",
  ],
  bullets: [
    "Free OPD at participating Kalki Sena Clinics.",
    "A doctor consult before any antibiotic, instead of self-medication.",
    "The correct medicine, dose, and duration when antibiotics are needed.",
    "Clear guidance to finish the prescribed course.",
    "Referral for tests, specialists, or hospitals when further care is needed.",
    "A digital OPD record through the Kalki Sena system, where available.",
    "AMR education for patients and families.",
    "A growing network of participating doctors and clinics.",
  ],
  quote: staticQuote,
  theme: "light",
};
