export const SITE = {
  name: "Noventis Holdings",
  legalName: "Noventis Holdings, Ltd",
  tagline: "Accelerating Infrastructure. Empowering Communities. Building the Future.",
  description:
    "Noventis Holdings is a global community development and infrastructure acceleration company headquartered in the United States and Africa.",
} as const;

export const LOGOS = {
  light: "/logo-light.png",
  dark: "/logo-dark.png",
} as const;

export function getCurrentYear() {
  return new Date().getFullYear();
}

export type OfficeId = "us" | "ng";

export const OFFICES = [
  {
    id: "us" as const,
    label: "United States",
    city: "Dover, DE",
    address: "8 The Green Suite Suite A\nDover, DE 19901, USA",
    icon: "location_on" as const,
    lat: 39.1582,
    lng: -75.5244,
    mapsQuery: "8 The Green Suite A, Dover, DE 19901, USA",
  },
  {
    id: "ng" as const,
    label: "Nigeria",
    city: "Abuja",
    address: "22 Koforidua Street, Wuse Zone 2\nAbuja, Nigeria",
    icon: "location_city" as const,
    lat: 9.0765,
    lng: 7.4898,
    mapsQuery: "22 Koforidua Street, Wuse Zone 2, Abuja, Nigeria",
  },
] as const;

export function getOfficeDirectionsUrl(officeId: OfficeId) {
  const office = OFFICES.find((o) => o.id === officeId)!;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapsQuery)}`;
}

export const CONTACT_EMAIL = "info@noventisholdingsltd.com";

/** Update href values when official profiles are live */
export const SOCIAL_LINKS = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/noventis-holdings", icon: "linkedin" as const },
  { id: "x", label: "X (Twitter)", href: "https://x.com/noventisholdings", icon: "x" as const },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/noventisholdings", icon: "facebook" as const },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/noventisholdings", icon: "instagram" as const },
] as const;

export const FOOTER_COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Leadership", href: "/about#leadership" },
  { label: "What We Do", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "Partner With Us", href: "/contact" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "What We Do" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const SECTORS = [
  {
    id: "technology",
    name: "Technology",
    href: "/services#technology",
    icon: "hub",
    description:
      "We advance digital inclusion, innovation ecosystems, and technology infrastructure, connecting people, businesses, and institutions with the tools they need to thrive.",
  },
  {
    id: "education",
    name: "Education",
    href: "/services#education",
    icon: "school",
    description:
      "We support learning initiatives, workforce development, skills training, and educational infrastructure to prepare individuals for future opportunities.",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    href: "/services#healthcare",
    icon: "medical_services",
    description:
      "We help improve access to healthcare resources, systems, facilities, and technology that support healthier communities.",
  },
  {
    id: "agriculture",
    name: "Agriculture",
    href: "/services#agriculture",
    icon: "agriculture",
    description:
      "We invest in agricultural development, food systems, agribusiness innovation, and sustainable practices that strengthen food security and economic resilience.",
  },
] as const;

export const IMAGES = {
  heroHome:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
  aboutCorporate:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2000&auto=format&fit=crop",
  technology:
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
  education:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop",
  healthcare:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
  agriculture:
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2070&auto=format&fit=crop",
  aboutHero:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2000&auto=format&fit=crop",
  contactMap:
    "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop",
} as const;

export const CONTACT_SUBJECTS = [
  "General Inquiry",
  "Partnership Proposal",
  "Technology & Innovation",
  "Education & Workforce",
  "Healthcare Solutions",
  "Agriculture & Food Systems",
] as const;
