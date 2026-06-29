import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Code2,
  FileText,
  Server,
  Database,
  Cpu,
  User,
  Briefcase,
  Rocket,
  Trophy,
  Layers,
  type LucideProps,
} from 'lucide-react';

const map = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
  code: Code2,
  file: FileText,
  server: Server,
  database: Database,
  cpu: Cpu,
  user: User,
  briefcase: Briefcase,
  rocket: Rocket,
  trophy: Trophy,
  layers: Layers,
} as const;

export type IconName = keyof typeof map;

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = map[name as IconName] ?? Code2;
  return <Cmp {...props} />;
}
