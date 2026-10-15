export const footerBrandBlurb =
  "Free OPD for 3 crore Nepalis, funded by Kalki Sena Drive profits and our book-and-T-shirt membership.";

export const footerLogo = "/images/logo-72e77c.png";

export const footerQuickLinksHeading = "Quick Links";

export { footerQuickNavItems as footerQuickLinks } from "@/data/navigation";

export const footerHelpHeading = "Help & Support";

export const footerHelpLinks = [
  { id: "privacy-policy", label: "Privacy Policy", href: "/privacy-policy" },
  { id: "terms-conditions", label: "Terms & Conditions", href: "/terms" },
] as const;

export const footerContactHeading = "Contact Us";

export type FooterContactItem = {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: string;
};

export const footerContactItems: FooterContactItem[] = [
  {
    id: "email",
    label: "Email",
    value: "contact@kalkiismresearch.org",
    href: "mailto:contact@kalkiismresearch.org",
    icon: "mdi:email-outline",
  },
  {
    id: "phone",
    label: "Phone",
    value: "+977 9764399409",
    href: "tel:+9779764399409",
    icon: "mdi:phone",
  },
  {
    id: "address",
    label: "Address",
    value: "Babar Mahal, Kathmandu Metropolitan City-11, Kathmandu, Nepal",
    href: "https://www.google.com/maps/search/?api=1&query=Babar%20Mahal%2C%20Kathmandu%20Metropolitan%20City-11%2C%20Kathmandu%2C%20Nepal",
    icon: "mdi:map-marker",
  },
];

export const footerCopyright =
  "Copyright © 2026. Kalkisena Clinic. All Rights Reserved";
