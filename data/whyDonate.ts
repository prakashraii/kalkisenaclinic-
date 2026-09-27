export const whyDonateHeading = "Why Donate?";

export const whyDonateReasons: string[] = [
  "Millions of Nepalis cannot afford the one-time membership. Find them, or donate to us.",
  "We use 100% of donations to cover Rs. 1,250 for people in rural areas.",
];

export const whyDonateDownloadIntro =
  "Kalki Sena Drive is South Asia’s first uncluttered super app: multi-service, easy, secure, with 24/7 support that saves time.";

export const whyDonateQrLabels = {
  separator: "Or,",
  scanTitle: "Scan the QR Code",
  appName: "Download the 'Kalki Sena' Super App",
} as const;

export const whyDonateStoreButtons = [
  { id: "play-store", label: "Play Store", icon: "logos:google-play-icon", href: "#" },
  { id: "apple-store", label: "Apple Store", icon: "mdi:apple", href: "#" },
] as const;

export const whyDonateAssets = {
  illustration: "/images/why-donate/illustration.png",
  qrCode: "/images/why-donate/qr.png",
} as const;
