// Shared site content used by the navbar, footer and modals.
// Edit links and phone numbers here once and every page picks up the change.

export const SITE_URL = "https://oleraischools.sc.ke";
export const EMAIL = "info@oleraischools.sc.ke";
export const WHATSAPP_URL = "https://wa.me/+254701316040";

export const SOCIAL_LINKS = [
  { href: "https://www.facebook.com/oleraischools", icon: "fab fa-facebook-f", label: "Facebook" },
  { href: "https://www.instagram.com/olerai_schools/", icon: "fab fa-instagram", label: "Instagram" },
  { href: WHATSAPP_URL, icon: "fab fa-whatsapp", label: "WhatsApp" },
];

// Items with `children` render as a dropdown.
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  {
    href: "/about",
    label: "About Us",
    children: [
      { href: "/about#history", label: "Our History" },
      { href: "/about#our_timeline", label: "Our Timeline" },
      { href: "/about#our_ethos", label: "Our Ethos" },
    ],
  },
  {
    href: "/campuses",
    label: "Campuses",
    children: [
      { href: "/campuses#jns", label: "Joliday Nursery School" },
      { href: "/campuses#osr", label: "Olerai School Rongai" },
      { href: "/campuses#osk", label: "Olerai School Kiserian" },
    ],
  },
  {
    href: "/programs",
    label: "Programs",
    children: [
      { href: "/programs#kindergarten", label: "Kindergarten" },
      { href: "/programs#primary", label: "Primary" },
      { href: "/programs#junior_school", label: "Junior School" },
      { href: "/programs#senior_school", label: "Senior School" },
    ],
  },
  { href: "/Clubs", label: "Clubs" },
  { href: "/alumni", label: "Alumni" },
  {
    href: "/admissions",
    label: "Join Us",
    children: [
      { href: "/admissions", label: "Admissions" },
      { href: "/careers", label: "Careers" },
    ],
  },
];

// Phone contacts shown in the footer; clicking one opens the contact modal.
export const CONTACT_GROUPS = [
  {
    school: "Joliday Nursery School",
    contacts: [
      { label: "Joliday Nursery School – Playgroup and Pre-Primary 1", phone: "+254 726 700697" },
      { label: "Joliday Nursery School – Pre-Primary 2", phone: "+254 729 454624" },
    ],
  },
  {
    school: "Olerai School Rongai",
    contacts: [
      { label: "General Enquiries", phone: "+254 701 316040" },
      { label: "Accounts Office", phone: "+254 701 316042" },
    ],
  },
  {
    school: "Olerai School Kiserian",
    contacts: [
      { label: "General Enquiries", phone: "+254 768 469600" },
      { label: "Olerai School Kiserian Kindergarten", phone: "+254 746 981999" },
    ],
  },
];
