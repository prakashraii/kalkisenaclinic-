export type WhatWeDoService = {
  id: string;
  title: string;
  description: string;
  icon: string;
  tall?: boolean;
};

export const whatWeDoIntro =
  "We run Morning Walk with Doctors across Nepal with doctors and students, so people finish the full dose their doctor prescribed.";

export const whatWeDoServices: WhatWeDoService[] = [
  {
    id: "funding",
    title: "Morning Walk",
    description: "Doctors and students build awareness to complete every prescribed dose.",
    icon: "/images/what-we-do/icon-funding.svg",
    tall: true,
  },
  {
    id: "clinic-support",
    title: "Free OPD",
    description: "Free doctor consultation at participating Kalki Sena Clinics.",
    icon: "/images/what-we-do/icon-clinic-support.svg",
    tall: true,
  },
  {
    id: "health-equity",
    title: "Membership",
    description: "Buy the book and T-shirt for free care, or to sponsor someone who cannot pay.",
    icon: "/images/what-we-do/icon-health-equity.svg",
    tall: true,
  },
  {
    id: "education-training",
    title: "Doctor Salaries",
    description: "Clinics receive 100% of Kalki Sena Drive profits to pay doctors.",
    icon: "/images/what-we-do/icon-education-training.svg",
    tall: true,
  },
  {
    id: "disaster-relief",
    title: "Right Prescription",
    description: "The correct medicine, dose, and duration when antibiotics are needed.",
    icon: "/images/what-we-do/icon-disaster-relief.svg",
  },
  {
    id: "charitable-pharmacies",
    title: "Full Course",
    description: "Guidance to complete the prescribed antibiotic course correctly.",
    icon: "/images/what-we-do/icon-charitable-pharmacies.svg",
  },
  {
    id: "quality-standards",
    title: "Referrals",
    description: "Lab tests, specialists, or hospitals when the OPD doctor advises further care.",
    icon: "/images/what-we-do/icon-quality-standards.svg",
  },
  {
    id: "healthcare-advocacy",
    title: "AMR Awareness",
    description: "Education for patients and families on antimicrobial resistance.",
    icon: "/images/what-we-do/icon-healthcare-advocacy.svg",
  },
];
