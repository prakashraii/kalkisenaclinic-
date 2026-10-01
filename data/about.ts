import { staticQuote, missionPanel, visionPanel } from "@/data/missionVision";
import { whatWeDoServices } from "@/data/whatWeDo";

export const aboutIntroParagraphLines = [
  "Kalki Sena Clinic offers free OPD consultations to 3 crore Nepalis through the Kalki Sena Drive app and our book-and-T-shirt membership.",
  "Clinics receive 100% of Drive profits to pay doctors, so consultations stay free and antibiotics are used only with a prescription.",
];

export const aboutIntroCtaLabel = "Get in touch";

export const aboutQuote = staticQuote;

export const aboutMissionContent = {
  title: missionPanel.title,
  intro: missionPanel.intro,
  bullets: missionPanel.bullets,
};

export const aboutVisionContent = {
  title: visionPanel.title,
  intro: visionPanel.intro,
};

export type AboutVisionCard = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export const aboutVisionCards: AboutVisionCard[] = whatWeDoServices.map((service, index) => ({
  id: service.id,
  title: service.title,
  description: visionPanel.bullets[index] ?? service.description,
  icon: service.icon,
}));

export type AboutCollageImage = {
  src: string;
  alt: string;
  className: string;
};

export type AboutMeetUsProfile = {
  id: string;
  name: string;
  title: string;
  bio: string[];
  image: string;
  imageAlt: string;
  theme: "light" | "dark";
  portraitVariant?: "feathered" | "rectangular" | "glow" | "cutout";
  imageGrayscale?: boolean;
  displayVariant?: "founder-cutout";
};

export const aboutMeetUsIntro = [
  "Meet the people building free OPD for Nepal through Kalki Sena Clinic, the Drive app, and Morning Walk with Doctors.",
];

export const aboutMeetUsProfiles: AboutMeetUsProfile[] = [
  {
    id: "uma-prasad-chairman",
    name: "Dr. Uma Shankar Prasad",
    title: "(Chairman of Kalkiism Clinic Center)",
    bio: [
      "Dr. Uma Shankar Prasad has 37 years of experience working with the Government of Nepal, Tribhuvan University, the UN system, bilateral and multilateral organizations, INGOs, and NGOs. He is a former member of the National Planning Commission (NPC) and former Chairman of the Health Insurance Board of the Government of Nepal. He has also served as a member of the HighLevel Cross-Sector Advisory Committee of Madhesh Province.",
      "Dr. Prasad holds a PhD in Economics from Jawaharlal Nehru University and has served as a Guest Researcher at the Institute of Federalism, University of Fribourg, Switzerland. Currently, he is a faculty member at the Central Department of Economics, Tribhuvan University",
    ],
    image: "/images/team-uma-prasad.png",
    imageAlt: "Dr. Uma Shankar Prasad, Chairman",
    theme: "light",
    portraitVariant: "glow",
  },
  {
    id: "kalki-jay-founder",
    name: "Kalki Jay Sah",
    title: "(Founder)",
    bio: [
      "Jay Sah is the author of 'The Kalkiist Manifesto,' a book that proposes a financial and economic revolution called 'Kalkiism' as a solution to end Kaliyuga, the current age of conflict and suffering, through political change rather than divine intervention",
    ],
    image: "/images/jay.sah.3.23.2024-removebg-preview 1.png",
    imageAlt: "Kalki Jay Sah, Founder",
    theme: "dark",
    portraitVariant: "cutout",
    displayVariant: "founder-cutout",
  },
  {
    id: "ajay-mishra",
    name: "Dr. Ajay Mishra",
    title: "(Senior Vice Chairman)",
    bio: [
      "Dr. Ajay Mishra is Senior Vice Chairman of Kalki Sena Clinic. He helps guide clinical leadership so families can see a doctor before they turn to antibiotics, and so participating clinics can keep consultations free.",
      "He works with the clinic’s doctors and partners to keep outpatient care practical, respectful, and focused on the right treatment at the right time.",
    ],
    image: "/images/team-ajay-mishra.png",
    imageAlt: "Dr. Ajay Mishra, Senior Vice Chairman",
    theme: "light",
    portraitVariant: "glow",
  },
  {
    id: "awadhesh-sah",
    name: "Dr. Awadhesh Sah",
    title: "(Vice Chairman)",
    bio: [
      "Dr. Awadhesh Sah is Vice Chairman of Kalki Sena Clinic. He supports the clinic’s work to make a doctor the first stop for people who think they need antibiotics, and to keep that visit within reach.",
      "He helps connect day-to-day care with the wider goal of responsible medicine use across Nepal.",
    ],
    image: "/images/team-awadhesh-sah.png",
    imageAlt: "Dr. Awadhesh Sah, Vice Chairman",
    theme: "dark",
    portraitVariant: "cutout",
  },
  {
    id: "pancha-kumari-manandhar",
    name: "Dr. Pancha Kumari Manandhar",
    title: "(Vice Chair Main)",
    bio: [
      "Dr. Pancha Kumari Manandhar is Vice Chair Main of Kalki Sena Clinic. She stands with the clinic’s effort to offer free outpatient consultations and clear guidance so antibiotics are used only when a doctor prescribes them.",
      "She encourages patients and families to finish the prescribed course and to seek further care when a doctor recommends it.",
    ],
    image: "/images/team-pancha-kumari.png",
    imageAlt: "Dr. Pancha Kumari Manandhar, Vice Chair Main",
    theme: "light",
    portraitVariant: "glow",
  },
];

export const aboutLegalFrameworkDescription =
  "KRC operates as an independent research institution, advocating for economic policies that will create a corruption-free system and prevent capital flight from Nepal.";

export type AboutSuccessStory = {
  id: string;
  text: string;
};

export const aboutSuccessStories: AboutSuccessStory[] = [
  {
    id: "dda-antibiotics-ban",
    text: "Our advocacy led to Nepal's Department of Drug Administration (DDA) banning reserved antibiotics to combat antibiotic resistance.",
  },
  {
    id: "doctors-pledge",
    text: "Over 50 doctors have pledged free healthcare to supporters of the movement.",
  },
  {
    id: "healthcare-reforms",
    text: "Healthcare reforms aim to save 20,000 lives annually.",
  },
];

export type AboutKeyDataStatPart = {
  text: string;
  highlight?: boolean;
};

export type AboutKeyDataStat = {
  id: string;
  lines: AboutKeyDataStatPart[][];
};

export const aboutKeyDataContent = {
  title: "Key Data on Public Health &",
  titleAccent: "Economic Crisis",
  graph: {
    src: "/images/keydata.png",
    alt: "Projected deaths in Nepal from 2040 to 2055",
  },
  stats: [
    {
      id: "antibiotic-resistance",
      lines: [
        [{ text: "Antibiotic resistance deaths" }],
        [{ text: "in Nepal (2025):" }],
        [{ text: "6,400 per year", highlight: true }],
      ],
    },
    {
      id: "projected-deaths",
      lines: [
        [{ text: "Projected " }, { text: "Deaths", highlight: true }],
        [{ text: "if no action is taken." }],
      ],
    },
  ] satisfies AboutKeyDataStat[],
};

export type AboutFatalCrisisItem = {
  id: string;
  label: string;
  icon: string;
};

export const aboutFatalCrisisContent = {
  title: "Annual Fatal Crisis In Nepal",
  items: [
    {
      id: "suicide-murder",
      label: "Suicide / Murder Deaths",
      icon: "/images/icons/hang.png",
    },
    {
      id: "female-feticide",
      label: "Female Feticide",
      icon: "/images/icons/femailf.png",
    },
    {
      id: "air-pollution",
      label: "Air Pollution Deaths",
      icon: "/images/icons/airpol.png",
    },
    {
      id: "lack-of-treatment",
      label: "Lack of Treatment",
      icon: "/images/icons/savewater.png",
    },
    {
      id: "global-warming",
      label: "Global Warming Effects",
      icon: "/images/icons/globlawarmaing.png",
    },
  ] satisfies AboutFatalCrisisItem[],
};

export const aboutMissionCollageImages: AboutCollageImage[] = [
  {
    src: "/images/about/surgical-scrubs.png",
    alt: "Medical professional in surgical scrubs",
    className:
      "relative z-10 aspect-[195/350] w-[110px] shrink-0 -mr-1 translate-x-2 overflow-hidden rounded-[15px] sm:w-[130px] sm:-mr-2 sm:translate-x-3 lg:w-[175px] lg:-mr-2 lg:translate-x-4",
  },
  {
    src: "/images/about/operating-room.png",
    alt: "Surgical team in operating room",
    className:
      "relative z-30 aspect-[299/529] w-[165px] shrink-0 overflow-hidden rounded-[15px] sm:w-[195px] lg:w-[268px]",
  },
  {
    src: "/images/about/doctor-stethoscope.png",
    alt: "Doctor with stethoscope",
    className:
      "relative z-10 aspect-[195/350] w-[110px] shrink-0 -ml-1 -translate-x-2 overflow-hidden rounded-[15px] sm:w-[130px] sm:-ml-2 sm:-translate-x-3 lg:w-[175px] lg:-ml-2 lg:-translate-x-4",
  },
];

