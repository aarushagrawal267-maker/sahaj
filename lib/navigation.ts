export type NavItem = {
  label: string;
  href: string;
};

/** Primary navigation, in the order requested in the brand brief. */
export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Mission", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Our Impact", href: "/impact" },
  { label: "Research", href: "/research" },
  { label: "3D Model", href: "/3d-model" },
  { label: "Contact", href: "/contact" },
];

export const pilotCta: NavItem = { label: "Join Our Pilot", href: "/contact?reason=pilot#contact-form" };

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Explore",
    items: [
      { label: "Products", href: "/products" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Our Impact", href: "/impact" },
      { label: "Research", href: "/research" },
      { label: "3D Model", href: "/3d-model" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "Our Mission", href: "/about" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Safety & Transparency", href: "/safety" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Get involved",
    items: [
      { label: "Register for the pilot", href: "/contact?reason=pilot#contact-form" },
      { label: "Review our concepts", href: "/contact?reason=clinical#contact-form" },
      { label: "Partner with us", href: "/contact?reason=partnership#contact-form" },
      { label: "Design with us", href: "/contact?reason=design#contact-form" },
    ],
  },
];
