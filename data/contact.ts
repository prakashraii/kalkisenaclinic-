import { footerContactItems } from "@/data/footer";

export const contactHeading = "Let's talk about your future success!";

export const contactSubtext =
  "Sign up at a nearby center or your college, or write to us about free OPD and Morning Walk with Doctors.";

const phoneItem = footerContactItems.find((item) => item.id === "phone")!;
const emailItem = footerContactItems.find((item) => item.id === "email")!;
const addressItem = footerContactItems.find((item) => item.id === "address")!;

export const contactPhone = {
  label: phoneItem.label,
  value: phoneItem.value,
  href: phoneItem.href,
  icon: phoneItem.icon,
};

export const contactEmail = {
  label: emailItem.label,
  value: emailItem.value,
  href: emailItem.href,
  icon: emailItem.icon,
};

export const contactAddress = {
  label: "Location",
  value: addressItem.value,
  href: addressItem.href,
  icon: addressItem.icon,
};

export const contactLocationCoords = {
  lat: 27.691661,
  lng: 85.325429,
  previewZoom: 14,
  modalZoom: 16,
} as const;

export const contactFormLabels = {
  fullName: "Your Full Name",
  email: "Email",
  phone: "Phone Number",
  enquiry: "What type of enquiries do you have?",
  message: "Message",
  submit: "Submit Form",
} as const;

export const contactEnquiryOptions = [
  { value: "", label: "Please Choose" },
  { value: "general", label: "General Inquiry" },
  { value: "volunteer", label: "Volunteer" },
  { value: "donation", label: "Donation" },
  { value: "partnership", label: "Partnership" },
  { value: "other", label: "Other" },
] as const;

export const contactHumanVerificationLabel = "I am human";
