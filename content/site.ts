/* Site-wide profile, contact, and navigation content.
   Updating this file never requires touching components. */

export interface SocialLink {
  label: string;
  href: string;
}

export const site = {
  name: "Fathima Reeha T.A",
  /* Poster line under the hero portrait. Letters A to Z only. */
  role: "CSE Undergraduate",
  location: "Kerala, India",
  lookingFor:
    "I am looking for opportunities to apply my skills to real-world challenges.",
  shortName: "Fathima Reeha",
  tagline: "CSE undergraduate building explainable AI for healthcare",
  /* First line under the hero role; the role above already says CSE. */
  heroLine: "Building explainable AI for healthcare",
  supportingLine:
    "Third-year engineering student working in Python, machine learning, and data — based in Kerala, India.",
  degree: "B.E. in Computer Science and Engineering",
  school: "P.A. College of Engineering",
  graduation: "2028",
  email: "reeha5622@gmail.com",
  // Downloadable PDF resume located at public/cv.pdf
  cvHref: "/cv.pdf",
  /* The two real photos, transparent cut-outs in public/photos. Other
     sections use the drawn avatars in public/art. */
  photos: {
    hero: { src: "/photos/reeha-hero.webp", width: 848, height: 1022 },
    skills: { src: "/photos/reeha-skills.webp", width: 919, height: 1025 },
  },
  lastUpdated: "2026-11-06",
  // Social links are omitted until real profile URLs are provided —
  // no placeholder links are shown.
  socials: [] as SocialLink[],
};

export interface CurrentlyItem {
  label: string;
  value: string;
}

export const currently: CurrentlyItem[] = [
  { label: "Studying", value: "B.E. CSE, 3rd year · CGPA 8.3/10" },
  {
    label: "Building",
    value: "SynCura – Explainable ICU Risk Monitoring System & Face Detection",
  },
  {
    label: "Looking for",
    value: "Opportunities to apply my skills to real-world challenges",
  },
];

export const bio: string[] = [
  "I am Fathima Reeha, a third-year Computer Science Engineering student at P.A. College of Engineering (2024–2028, CGPA 8.3/10) with strong programming skills in Python and Java.",
  "I am currently developing SynCura, an explainable AI-based ICU risk monitoring system that predicts early patient risk from clinical data, alongside a real-time Face Detection project.",
  "I care about Artificial Intelligence, Data Structures, and practical software that solves real problems — and I am looking for opportunities to apply my skills to real-world challenges.",
];

export const researchInterests: string[] = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Structures",
  "Real-time health monitoring",
];

export interface NavItem {
  label: string;
  href: string;
}

export const nav: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Education", href: "/#education" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];
