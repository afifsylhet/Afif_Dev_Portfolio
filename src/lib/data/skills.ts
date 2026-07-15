import type { Skill } from "@/lib/types";

export const skills: Skill[] = [
  // Frontend
  { name: "HTML5", slug: "html5", category: "Frontend", color: "#E34F26" },
  { name: "CSS3", slug: "css3", category: "Frontend", color: "#1572B6" },
  { name: "JavaScript", slug: "javascript", category: "Frontend", color: "#F7DF1E" },
  { name: "Bootstrap", slug: "bootstrap", category: "Frontend", color: "#7952B3" },
  { name: "Tailwind CSS", slug: "tailwindcss", category: "Frontend", color: "#06B6D4" },
  { name: "Material UI", slug: "mui", category: "Frontend", color: "#007FFF" },
  { name: "ShadCN UI", slug: "shadcnui", category: "Frontend", color: "#8b7cf6" },
  { name: "React", slug: "react", category: "Frontend", color: "#61DAFB" },
  { name: "Next.js", slug: "nextdotjs", category: "Frontend", color: "#8b7cf6" },

  // Backend
  { name: "Node.js", slug: "nodedotjs", category: "Backend", color: "#339933" },
  { name: "Express", slug: "express", category: "Backend", color: "#94a3b8" },
  { name: "Go", slug: "go", category: "Backend", color: "#00ADD8" },
  { name: "Echo", slug: "echo", category: "Backend", color: "#22D3EE" },

  // Database
  { name: "MongoDB", slug: "mongodb", category: "Database", color: "#47A248" },
  { name: "PostgreSQL", slug: "postgresql", category: "Database", color: "#4169E1" },
  { name: "Prisma", slug: "prisma", category: "Database", color: "#94a3b8" },
  { name: "Mongoose", slug: "mongoose", category: "Database", color: "#880000" },
  { name: "GORM", slug: "go", category: "Database", color: "#00ADD8" },

  // Mobile
  { name: "React Native", slug: "react", category: "Mobile", color: "#61DAFB" },

  // Desktop
  { name: "Electron", slug: "electron", category: "Desktop", color: "#47848F" },

  // Languages
  { name: "JavaScript", slug: "javascript", category: "Languages", color: "#F7DF1E" },
  { name: "TypeScript", slug: "typescript", category: "Languages", color: "#3178C6" },
  { name: "Go", slug: "go", category: "Languages", color: "#00ADD8" },

  // Dev Tools
  { name: "Git", slug: "git", category: "Dev Tools", color: "#F05032" },
  { name: "GitHub", slug: "github", category: "Dev Tools", color: "#8b7cf6" },
  { name: "Docker", slug: "docker", category: "Dev Tools", color: "#2496ED" },
  { name: "VS Code", slug: "visualstudiocode", category: "Dev Tools", color: "#007ACC" },

  // AI Tools
  { name: "Claude", slug: "anthropic", category: "AI Tools", color: "#D97757" },
  { name: "Codex", slug: "openai", category: "AI Tools", color: "#412991" },
  { name: "Cursor", slug: "cursor", category: "AI Tools", color: "#8b7cf6" },
  { name: "GitHub Copilot", slug: "githubcopilot", category: "AI Tools", color: "#8b7cf6" },
  { name: "Gemini Code Assist", slug: "googlegemini", category: "AI Tools", color: "#8E75B2" },
];

export const skillCategoryOrder: Skill["category"][] = [
  "Frontend",
  "Backend",
  "Database",
  "Mobile",
  "Desktop",
  "Languages",
  "Dev Tools",
  "AI Tools",
];
