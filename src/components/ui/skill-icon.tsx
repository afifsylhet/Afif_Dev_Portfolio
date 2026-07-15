import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiBootstrap,
  SiTailwindcss,
  SiMui,
  SiShadcnui,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiGo,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiMongoose,
  SiElectron,
  SiTypescript,
  SiGit,
  SiGithub,
  SiDocker,
  SiClaude,
  SiCursor,
  SiGithubcopilot,
  SiGooglegemini,
} from "react-icons/si";
import { Code2, Sparkles, MonitorSmartphone } from "lucide-react";

const iconMap: Record<string, IconType> = {
  html5: SiHtml5,
  css3: SiCss,
  javascript: SiJavascript,
  bootstrap: SiBootstrap,
  tailwindcss: SiTailwindcss,
  mui: SiMui,
  shadcnui: SiShadcnui,
  react: SiReact,
  nextdotjs: SiNextdotjs,
  nodedotjs: SiNodedotjs,
  express: SiExpress,
  go: SiGo,
  echo: Code2 as unknown as IconType,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  prisma: SiPrisma,
  mongoose: SiMongoose,
  electron: SiElectron,
  typescript: SiTypescript,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
  visualstudiocode: MonitorSmartphone as unknown as IconType,
  anthropic: SiClaude,
  claude: SiClaude,
  openai: Sparkles as unknown as IconType,
  cursor: SiCursor,
  githubcopilot: SiGithubcopilot,
  googlegemini: SiGooglegemini,
};

interface SkillIconProps {
  slug: string;
  className?: string;
  color?: string;
}

export function SkillIcon({ slug, className, color }: SkillIconProps) {
  const Icon = iconMap[slug] ?? Code2;
  return <Icon className={className} style={color ? { color } : undefined} />;
}
