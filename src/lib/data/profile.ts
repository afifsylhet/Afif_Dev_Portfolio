import type { SocialLink } from "@/lib/types";

export const profile = {
  name: "Afif Ahmed",
  role: "Full-Stack Developer",
  available: true,
  eyebrow: "AVAILABLE FOR FREELANCE & FULL-TIME ROLES",
  headline:
    "Full-Stack Developer building fast, reliable products — backed by 13 years running operations at global institutions.",
  subheading:
    "I'm Afif Ahmed. I design and ship web, mobile and desktop applications with React, Next.js, Express.js, TypeScript, JavaScript and Go — and I bring 13+ years of data, information-management, finance and administrative experience from Johns Hopkins University and UN-funded humanitarian programs (IOM, UNICEF) to every product decision.",
  metaDescription:
    "Afif Ahmed — Full-Stack Developer (React, Next.js, Go, MongoDB) with 13+ years of operational experience across international humanitarian programs. 20+ shipped projects.",
  stats: [
    { value: "20+", label: "Projects Shipped" },
    { value: "3+", label: "Years in Software Dev" },
    { value: "13+", label: "Years Professional Experience" },
  ],
  email: "afif.ahmed@yahoo.com",
  phone: "+8801739945728",
  whatsapp: "8801739945728",
  location: "Bangladesh · Remote worldwide",
  resumeUrl: "/resume-afif-ahmed.pdf",
  photo: "/afif.jpg",
};

export const socials: SocialLink[] = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/afifahmedbd/", icon: "linkedin" },
  { label: "GitHub", url: "https://github.com/afifsylhet/", icon: "github" },
  { label: "Facebook", url: "https://www.facebook.com/afif.ahmed.50/", icon: "facebook" },
  { label: "Instagram", url: "https://www.instagram.com/afifsylhet/", icon: "instagram" },
];
