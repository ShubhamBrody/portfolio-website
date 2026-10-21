import { type IconType } from 'react-icons';
import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiCplusplus,
  SiOpenjdk,
  SiFastapi,
  SiNestjs,
  SiFastify,
  SiNodedotjs,
  SiCelery,
  SiRedis,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiQt,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiSqlite,
  SiPrisma,
  SiDocker,
  SiKubernetes,
  SiOpenai,
  SiPytorch,
  SiNvidia,
  SiFfmpeg,
  SiStripe,
  SiSalesforce,
  SiGo,
  SiSpringboot,
  SiDotnet,
  SiKotlin,
  SiOllama,
  SiGreensock,
  SiAnthropic,
  SiGit,
  SiExpress,
  SiH2Database,
} from 'react-icons/si';
import { FaMicrosoft } from 'react-icons/fa';
import { TbBrandCSharp } from 'react-icons/tb';

/**
 * Maps a technology / company name to its brand icon. Returns null for names
 * without a known logo so the label simply renders as text.
 */
const MAP: Record<string, IconType> = {
  // languages
  python: SiPython,
  typescript: SiTypescript,
  javascript: SiJavascript,
  'c/c++': SiCplusplus,
  'c++20': SiCplusplus,
  'c#': TbBrandCSharp,
  go: SiGo,
  java: SiOpenjdk,
  kotlin: SiKotlin,
  // backend
  fastapi: SiFastapi,
  'spring boot': SiSpringboot,
  '.net 8': SiDotnet,
  nestjs: SiNestjs,
  fastify: SiFastify,
  'node.js': SiNodedotjs,
  express: SiExpress,
  celery: SiCelery,
  redis: SiRedis,
  // frontend / desktop
  'next.js': SiNextdotjs,
  react: SiReact,
  'tailwind css': SiTailwindcss,
  pyside6: SiQt,
  // data / infra
  postgresql: SiPostgresql,
  mysql: SiMysql,
  mongodb: SiMongodb,
  sqlite: SiSqlite,
  prisma: SiPrisma,
  h2: SiH2Database,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  git: SiGit,
  // ai / ml
  'azure openai': SiOpenai,
  openai: SiOpenai,
  whisper: SiOpenai,
  anthropic: SiAnthropic,
  ollama: SiOllama,
  pytorch: SiPytorch,
  cuda: SiNvidia,
  'ffmpeg (nvenc)': SiFfmpeg,
  ffmpeg: SiFfmpeg,
  gsap: SiGreensock,
  stripe: SiStripe,
  // companies
  microsoft: FaMicrosoft,
  salesforce: SiSalesforce,
};

export function TechIcon({
  name,
  size = 14,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const Cmp = MAP[name.trim().toLowerCase()];
  if (!Cmp) return null;
  return <Cmp size={size} className={className} aria-hidden />;
}
