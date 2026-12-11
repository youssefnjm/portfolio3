import { LuBrickWall, LuHardDrive, LuKeyRound, LuLayers, LuLock, LuShieldCheck, LuWorkflow } from 'react-icons/lu'
import {
  SiC,
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFramer,
  SiGnubash,
  SiGreensock,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMongoose,
  SiNestjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import { TbApi, TbBrandOpenai, TbSql } from 'react-icons/tb'

// Keys match the tool names in data/skills.js. Generic icons stand in where no brand logo fits.
const ICONS = {
  React: SiReact,
  TypeScript: SiTypescript,
  'Tailwind CSS': SiTailwindcss,
  GSAP: SiGreensock,
  'Framer Motion': SiFramer,
  Vite: SiVite,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  NestJS: SiNestjs,
  'Socket.io': SiSocketdotio,
  'REST APIs': TbApi,
  'OpenAI API': TbBrandOpenai,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Mongoose: SiMongoose,
  SQL: TbSql,
  Docker: SiDocker,
  'Docker Compose': LuLayers,
  Nginx: SiNginx,
  'TLS / SSL': LuLock,
  'CI basics': LuWorkflow,
  Linux: SiLinux,
  Bash: SiGnubash,
  SSH: LuKeyRound,
  UFW: LuBrickWall,
  AppArmor: LuShieldCheck,
  LVM: LuHardDrive,
  JavaScript: SiJavascript,
  C: SiC,
  'C++': SiCplusplus,
}

/** Monochrome logo for a tool name; renders nothing for an unknown tool. */
export default function ToolIcon({ name, className }) {
  const Icon = ICONS[name]
  return Icon ? <Icon aria-hidden="true" className={className} /> : null
}
