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
} from 'react-icons/si';
import { FaMicrosoft } from 'react-icons/fa';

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
  java: SiOpenjdk,
  // backend
  fastapi: SiFastapi,
  nestjs: SiNestjs,
  fastify: SiFastify,
  'node.js': SiNodedotjs,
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
  docker: SiDocker,
  kubernetes: SiKubernetes,
  // ai / ml
  'azure openai': SiOpenai,
  openai: SiOpenai,
  pytorch: SiPytorch,
  cuda: SiNvidia,
  'ffmpeg (nvenc)': SiFfmpeg,
  ffmpeg: SiFfmpeg,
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
