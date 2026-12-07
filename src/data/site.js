export const site = {
  year: 2026,
  name: "Your Name",
  initials: "YN",
  role: "Full Stack Developer",
  email: "hello@example.com",
  location: "Open to remote work",
  availability: "Available for new projects",
  hero: {
    eyebrow: "Computer Science graduate · Laravel & Next.js",
    title: "I build thoughtful web experiences that feel effortless.",
    description:
      "I'm a full stack developer working with Laravel and Next.js. I recently graduated with a Bachelor's degree in Computer Science and spent one year interning across two companies, six months at each. This portfolio is a frontend-first showcase while the backend side comes later.",
    roles: ["Full Stack Developer", "Laravel Developer", "Next.js Developer", "Creative Problem Solver"],
  },
  about: {
    label: "About",
    title: "A little about me",
    paragraphs: [
      "I'm a recent Computer Science graduate who enjoys turning ideas into practical, polished digital products. My main stack is Laravel and Next.js, and I like working across the whole product flow from database design to the final interaction detail.",
      "I've completed one year of internship experience split between two companies, with six months at each. Those experiences helped me become more comfortable collaborating with teams, shipping real features, and learning quickly when requirements change.",
      "Right now I'm focused on strengthening my frontend craft: responsive layouts, motion, accessibility, and interfaces that feel good on every device.",
    ],
    interests: ["Interactive UI", "Design systems", "Motion", "Clean architecture"],
  },
  stats: [
    { value: "1+", label: "Year of internship" },
    { value: "2", label: "Companies" },
    { value: "CS", label: "Bachelor's degree" },
    { value: "2", label: "Core stacks" },
  ],
  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Email", href: "mailto:hello@example.com" },
  ],
  experience: [
    {
      company: "Company A",
      role: "Full Stack Developer Intern",
      start: "Jul 2025",
      end: "Dec 2025",
      period: "6 months",
      stack: ["Laravel", "Next.js", "TailwindCSS"],
      highlights: [
        "Built and maintained responsive features for a customer-facing dashboard.",
        "Connected Laravel APIs to Next.js screens and verified the full request flow.",
        "Improved shared UI components and joined code reviews with the product team.",
      ],
    },
    {
      company: "Company B",
      role: "Web Developer Intern",
      start: "Jan 2026",
      end: "Jun 2026",
      period: "6 months",
      stack: ["Laravel", "Next.js", "JavaScript"],
      highlights: [
        "Turned design screens into accessible, mobile-first interfaces.",
        "Added filtering, pagination, and form validation to internal admin tools.",
        "Documented components and handed off clean, maintainable work.",
      ],
    },
  ],
};

export const pageTransitionTypes = {
  enter: {
    "nav-forward": "nav-forward",
    "nav-back": "nav-back",
    default: "none",
  },
  exit: {
    "nav-forward": "nav-forward",
    "nav-back": "nav-back",
    default: "none",
  },
};
