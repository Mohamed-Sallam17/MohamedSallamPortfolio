export const profile = {
  name: "Mohamed Sallam",
  role: "Frontend & CMS developer",
  email: "m.sallam1920@gmail.com",
  phone: "+20 100 683 0249",
  whatsapp:
    "https://wa.me/201006830249?text=" +
    encodeURIComponent("Hello Mohamed, I saw your portfolio and I'd like to discuss a project with you."),
  linkedin: "https://www.linkedin.com/in/mohamed-sallam-46b3b6237",
  github: "https://github.com/Mohamed-Sallam17",
  cv: "/Mohamed_Sallam_CV.pdf",
};

export const roles = ["Frontend", "WordPress", "Salla", "Zid", "Shopify"];

/** Oldest first, the timeline is drawn downwards. */
export const experience = [
  { id: "azzrk", company: "Azzrk", from: "2023", to: "2025", role: "WordPress team lead", place: "In-house",
    text: "I led the WordPress team, reviewed the code and built company websites from start to handover." },
  { id: "wogod", company: "Wogod", from: "2025", to: "2026", role: "WordPress & e-commerce developer", place: "Remote",
    text: "I built and customised client websites and stores with a team spread across different places." },
  { id: "wameed", company: "Wameed", from: "2026", to: "now", role: "WordPress developer", place: "Digital agency",
    text: "I turn approved UI designs into WordPress websites and stores for the agency's clients." },
];

export const tools = [
  { group: "Stores", items: ["Salla", "Zid", "Shopify", "WooCommerce"] },
  { group: "WordPress", items: ["PHP", "Elementor", "ACF", "Custom themes"] },
  { group: "Frontend", items: ["HTML & CSS", "JavaScript", "Tailwind CSS", "React", "Next.js"] },
  { group: "Themes & workflow", items: ["Twig", "Salla themes", "Git"] },
];

export const steps = [
  { title: "Listen", text: "You tell me what you sell, who buys it and what you want the site to do." },
  { title: "Collect", text: "We gather your ideas, your references and the way you want to present the service." },
  { title: "Design", text: "The ideas become a UI you can look at, comment on and approve." },
  { title: "Build", text: "I develop the approved design on your platform, for phone and desktop." },
];

/** The "Start a project" sentence. `label` is what the list shows, `text` is what the sentence and the message say. */
export const brief = [
  { id: "need", ask: "What do you need?", before: "I need", options: [
    { label: "Online store", text: "an online store" },
    { label: "Company website", text: "a company website" },
    { label: "Theme customisation", text: "a customised theme" },
    { label: "Fixes on my site", text: "fixes for my site" },
  ] },
  { id: "platform", ask: "Which platform?", before: "on", options: [
    { label: "Salla", text: "Salla" },
    { label: "Zid", text: "Zid" },
    { label: "Shopify", text: "Shopify" },
    { label: "WordPress", text: "WordPress" },
    { label: "Not sure yet", text: "the right platform" },
  ] },
  { id: "have", ask: "What do you have ready?", before: ", I have", options: [
    { label: "Ready design", text: "a ready design" },
    { label: "Only a logo", text: "only a logo" },
    { label: "Just an idea", text: "just an idea" },
  ] },
  { id: "when", ask: "When do you want to start?", before: ", and I want to start", options: [
    { label: "This month", text: "this month" },
    { label: "Next month", text: "next month" },
    { label: "No rush", text: "when you are free" },
  ] },
];
