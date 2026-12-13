/**
 * Centralized content configuration for Nexora website.
 * Single source of truth for all editable website content.
 */

import { products, stats, trustPoints, applications, pillars, testimonials, categories } from "./data";

export type HeroContent = {
  badge: string;
  headline: string;
  headlineHighlight: string;
  description: string;
  primaryButtonText: string;
  primaryButtonHref: string;
  secondaryButtonText: string;
  secondaryButtonHref: string;
  cardTitle: string;
  cardDescription: string;
  catalogButtonText: string;
  downloadButtonText: string;
  trustFeatures: { icon: string; title: string; desc: string }[];
};

export type AboutContent = {
  badge: string;
  headline: string;
  headlineHighlight: string;
  description: string;
  storyTitle: string;
  storyParagraphs: string[];
  stats: { value: string; label: string }[];
  missionItems: { icon: string; title: string; desc: string; color: string }[];
  certificationItems: { title: string; desc: string; icon: string }[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
  ctaButtonHref: string;
};

export type ContactContent = {
  badge: string;
  headline: string;
  description: string;
  emails: { label: string; href: string; value: string }[];
  phones: { label: string; href: string; value: string }[];
  office: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
  officeHours: string[];
};

export type FooterContent = {
  ctaTitle: string;
  ctaHighlight: string;
  ctaDescription: string;
  companyDescription: string;
  quickLinks: { label: string; href: string }[];
  contactEmails: { label: string; href: string }[];
  contactPhone: { label: string; href: string; value: string };
  socials: { label: string; href: string; icon: string }[];
  copyrightPrefix: string;
};

export type NavbarContent = {
  links: { href: string; label: string }[];
  ctaText: string;
  ctaHref: string;
  logoSrc: string;
  logoAlt: string;
};

export type WhatsAppContent = {
  phoneNumber: string;
  message: string;
  label: string;
};

export type SiteContent = {
  siteName: string;
  companyName: string;
  companyDescription: string;
  address: string;
  emailSales: string;
  emailInfo: string;
  phone: string;
  whatsapp: WhatsAppContent;
  navbar: NavbarContent;
  hero: HeroContent;
  about: AboutContent;
  contact: ContactContent;
  footer: FooterContent;
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    description: string;
    keywords: string[];
    authors: string[];
    creator: string;
    publisher: string;
    siteUrl: string;
    siteName: string;
    ogImage: string;
    locale: string;
    twitterSite: string;
    jsonLd: {
      name: string;
      url: string;
      logo: string;
      description: string;
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      postalCode: string;
      addressCountry: string;
      telephone: string;
      emailSales: string;
      emailInfo: string;
      facebook: string;
      instagram: string;
    };
  };
  products: {
    name: string;
    category: string;
    type: string;
    benefit: string;
    specs: string[];
  }[];
  stats: { value: string; label: string }[];
  trustPoints: { title: string; description: string }[];
  applications: { title: string; description: string }[];
  pillars: { title: string; description: string }[];
  testimonials: { name: string; role: string; quote: string }[];
  categories: { title: string; description: string }[];
};

/**
 * Default content - edit these values to change website content without touching code.
 */
export const defaultContent: SiteContent = {
  products,
  stats,
  trustPoints,
  applications,
  pillars,
  testimonials,
  categories,
  siteName: "Nexora Global Industries",
  companyName: "Nexora Global Industries Pvt Ltd",
  companyDescription:
    "Manufacturer and exporter of premium tile adhesives, epoxy, grouts, and waterproofing solutions based in Ahmedabad, India. 15+ years experience, 8 countries served.",
  address:
    "Shade No 2, Survey No-1525/119, Near Navkar Heights, off. S.P. Ring Road, Ognaj, Ahmedabad - 380060",
  emailSales: "sales@nexoraindia.org",
  emailInfo: "info@nexoraindia.org",
  phone: "+91 92748 58900",
  whatsapp: {
    phoneNumber: "+919274858900",
    message: "Hi! I'm interested in Nexora products. Please share your catalog and pricing.",
    label: "Chat on WhatsApp",
  },
  navbar: {
    links: [
      { href: "/", label: "Home" },
      { href: "#products", label: "Products" },
      { href: "/about", label: "About" },
      { href: "/catalog", label: "Catalog" },
      { href: "/contact", label: "Contact" },
    ],
    ctaText: "Get in Touch",
    ctaHref: "#contact",
    logoSrc: "/NEXORA%20Logo%20Final-01.svg",
    logoAlt: "Nexora",
  },
  hero: {
    badge: "Manufacturer & Exporter",
    headline: "Construction chemicals",
    headlineHighlight: "crafted for durability",
    description:
      "Nexora Global Industries delivers premium tile adhesives, PU systems, epoxy, grout, waterproofing, and finishing products across 8 countries — built for project efficiency and export-ready performance.",
    primaryButtonText: "Request a quote",
    primaryButtonHref: "#contact",
    secondaryButtonText: "Explore products",
    secondaryButtonHref: "#products",
    cardTitle:
      "Premium performance across tile, masonry, and finishing workflows.",
    cardDescription:
      "Our products are built to reduce site risk, speed installation, and provide strong, long-lasting results in both residential and commercial projects.",
    catalogButtonText: "View catalog",
    downloadButtonText: "Download catalog",
    trustFeatures: [
      { icon: "🚢", title: "Export-ready manufacturing", desc: "Consistent quality for international supply chains" },
      { icon: "✅", title: "Trusted certification", desc: "Quality control at every stage of production" },
      { icon: "🛠️", title: "Technical support", desc: "Expert guidance from product selection to site" },
    ],
  },
  about: {
    badge: "About Nexora",
    headline: "Built on manufacturing excellence and",
    headlineHighlight: "export-ready quality.",
    description:
      "With over 15 years of industry experience, Nexora Global Industries has established itself as a trusted manufacturer and exporter of construction chemicals, serving contractors, distributors, and project teams across 8 countries.",
    storyTitle: "Our story",
    storyParagraphs: [
      "Nexora Global Industries Pvt Ltd began with a simple vision: to deliver high-performance construction chemicals that make every project stronger, faster, and more reliable. From our manufacturing facility in Ahmedabad, Gujarat, we have grown to serve clients across 8 countries with a commitment to quality and innovation.",
      "Our product portfolio spans six major categories — tile adhesives, PU adhesives, epoxy systems, grouts & plasters, waterproofing, and wall putty — each formulated to meet the demands of modern construction, from residential homes to large-scale commercial and industrial projects.",
    ],
    stats: [
      { value: "15+", label: "Years experience" },
      { value: "8", label: "Countries served" },
      { value: "100+", label: "Trusted partners" },
      { value: "6", label: "Product families" },
    ],
    missionItems: [
      { icon: "🎯", title: "Quality Assured", desc: "Manufacturing and export processes built to international standards.", color: "from-nx-600/10 to-nx-400/5" },
      { icon: "💡", title: "Focused Innovation", desc: "Products designed to lower installation risk and improve finish performance.", color: "from-nx-600/10 to-nx-400/5" },
      { icon: "🤝", title: "Professional Support", desc: "Technical guidance from product selection through project delivery.", color: "from-nx-600/10 to-nx-400/5" },
    ],
    certificationItems: [
      { title: "ISO Certified", desc: "Quality management systems verified", icon: "🏅" },
      { title: "Export Ready", desc: "Products packaged for international supply chains", icon: "📦" },
      { title: "Batch Testing", desc: "Every batch undergoes rigorous quality checks", icon: "🧪" },
      { title: "Technical Support", desc: "On-site guidance for every project", icon: "🛠️" },
    ],
    ctaTitle: "Let's work together",
    ctaDescription: "Ready to start your next project? Reach out to our team today.",
    ctaButtonText: "Get in touch →",
    ctaButtonHref: "/contact",
  },
  contact: {
    badge: "Contact",
    headline: "Ready to start your next project?",
    description:
      "Send your requirements and our team will respond with product recommendations and support options.",
    emails: [
      { label: "Sales", href: "mailto:sales@nexoraindia.org", value: "sales@nexoraindia.org" },
      { label: "General", href: "mailto:info@nexoraindia.org", value: "info@nexoraindia.org" },
    ],
    phones: [
      { label: "Customer care", href: "tel:+919274858900", value: "+91 92748 58900" },
      { label: "WhatsApp", href: "https://wa.me/919274858900", value: "+91 92748 58900" },
    ],
    office: [
      {
        label: "Ahmedabad",
        value: "Shade No 2, Survey No-1525/119, Near Navkar Heights, off. S.P. Ring Road, Ognaj, Ahmedabad - 380060",
      },
    ],
    faqs: [
      { q: "Do you offer technical support on-site?", a: "Yes, our technical team provides on-site guidance for all major projects." },
      { q: "What is the minimum order quantity?", a: "We cater to both small and large orders. Contact us for details." },
      { q: "Do you have export documentation?", a: "Yes, all products come with full export documentation including TDS and MSDS." },
      { q: "What is the typical delivery time?", a: "Within 7-15 days depending on order size and destination." },
    ],
    officeHours: [
      "Mon – Fri: 9:00 AM – 6:00 PM",
      "Sat: 10:00 AM – 2:00 PM",
      "Sun: Closed",
    ],
  },
  footer: {
    ctaTitle: "Ready to build with",
    ctaHighlight: "Nexora",
    ctaDescription:
      "Get in touch and let our team recommend the perfect construction chemical solution for your next project.",
    companyDescription:
      "Nexora Global Industries Pvt Ltd — an Indian manufacturer and exporter of construction chemicals based in Ahmedabad, Gujarat, India. With 15+ years of industry experience, 100+ trusted partners, and a presence in 8 countries.",
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "Products", href: "#products" },
      { label: "Solutions", href: "#categories" },
      { label: "Catalog", href: "/catalog" },
      { label: "Contact", href: "#contact" },
    ],
    contactEmails: [
      { label: "sales@nexoraindia.org", href: "mailto:sales@nexoraindia.org" },
      { label: "info@nexoraindia.org", href: "mailto:info@nexoraindia.org" },
    ],
    contactPhone: {
      label: "+91 92748 58900",
      href: "tel:+919274858900",
      value: "+91 92748 58900",
    },
    socials: [
      { label: "Facebook", href: "https://www.facebook.com/share/1EYNPkeWqs/", icon: "facebook" },
      { label: "Instagram", href: "https://www.instagram.com/industriesnexora", icon: "instagram" },
    ],
    copyrightPrefix: "Marketed & Manufactured By: Nexora Global Industries Pvt Ltd",
  },
  seo: {
    defaultTitle: "Nexora Global Industries",
    titleTemplate: "%s | Nexora Global Industries",
    description:
      "Manufacturer and exporter of premium tile adhesives, epoxy, grouts, and waterproofing solutions based in Ahmedabad, India. 15+ years experience, 8 countries served.",
    keywords: [
      "construction chemicals", "tile adhesive", "epoxy", "waterproofing",
      "grout", "wall putty", "PU adhesive", "manufacturer", "exporter", "India",
    ],
    authors: ["Nexora Global Industries Pvt Ltd"],
    creator: "Nexora Global Industries Pvt Ltd",
    publisher: "Nexora Global Industries Pvt Ltd",
    siteUrl: "https://www.nexoraindia.org",
    siteName: "Nexora Global Industries",
    ogImage: "/NEXORA Logo Final-01.png",
    locale: "en_IN",
    twitterSite: "@nexoraindia",
    jsonLd: {
      name: "Nexora Global Industries Pvt Ltd",
      url: "https://www.nexoraindia.org",
      logo: "https://www.nexoraindia.org/nexora-logo.svg",
      description: "Manufacturer and exporter of premium construction chemicals based in Ahmedabad, Gujarat, India.",
      streetAddress: "Shade No 2, Survey No-1525/119, Near Navkar Heights, off. S.P. Ring Road, Ognaj",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "380060",
      addressCountry: "IN",
      telephone: "+91-92748-58900",
      emailSales: "sales@nexoraindia.org",
      emailInfo: "info@nexoraindia.org",
      facebook: "https://www.facebook.com/share/1EYNPkeWqs/",
      instagram: "https://www.instagram.com/industriesnexora",
    },
  },
};