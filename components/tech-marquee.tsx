import type { ReactElement, SVGProps } from 'react'
import { marqueeTech } from '@/lib/data'
import {
  PythonIcon,
  TypeScriptIcon,
  ReactIcon,
  NodeIcon,
  FastApiIcon,
  Yolov8Icon,
  OpenAiIcon,
  PostgreSqlIcon,
  MongoDbIcon,
  TailwindIcon,
  JavaIcon,
  LinuxIcon,
  CppIcon,
  JavaScriptIcon,
  Html5Icon,
  Css3Icon,
  BootstrapIcon,
  SupabaseIcon,
  MySqlIcon,
  SqlServerIcon,
  GitIcon,
  GithubIcon,
  JsonIcon,
  RestApiIcon,
  XamppIcon,
} from './brand-icons'

const techIcons: Record<string, (props: SVGProps<SVGSVGElement>) => ReactElement> = {
  Java: JavaIcon,
  Python: PythonIcon,
  'C/C++': CppIcon,
  JavaScript: JavaScriptIcon,
  TypeScript: TypeScriptIcon,
  HTML5: Html5Icon,
  CSS3: Css3Icon,
  'React.js': ReactIcon,
  'Node.js': NodeIcon,
  FastAPI: FastApiIcon,
  'Tailwind CSS': TailwindIcon,
  Bootstrap: BootstrapIcon,
  YOLOv8: Yolov8Icon,
  'OpenAI API': OpenAiIcon,
  PostgreSQL: PostgreSqlIcon,
  Supabase: SupabaseIcon,
  MySQL: MySqlIcon,
  MongoDB: MongoDbIcon,
  'SQL Server': SqlServerIcon,
  Git: GitIcon,
  GitHub: GithubIcon,
  Linux: LinuxIcon,
  'REST APIs': RestApiIcon,
  XAMPP: XamppIcon,
  JSON: JsonIcon,
}

export function TechMarquee() {
  const items = [...marqueeTech, ...marqueeTech]

  return (
    <section aria-label="Tech stack" className="relative py-14 sm:py-20">
      <div className="marquee-mask mx-auto w-full max-w-[1700px] overflow-hidden">
        <ul className="animate-marquee flex w-max items-center gap-10 sm:gap-14" role="list">
          {items.map((tech, i) => {
            const Icon = techIcons[tech]
            return (
              <li
                key={`${tech}-${i}`}
                className="group flex flex-col items-center gap-2.5"
                aria-hidden={i >= marqueeTech.length}
              >
                {Icon ? (
                  <Icon className="h-7 w-7 text-muted-foreground/55 transition-colors duration-300 group-hover:text-accent sm:h-9 sm:w-9" />
                ) : (
                  <span className="font-display text-lg font-semibold text-muted-foreground/70 sm:text-2xl">
                    {tech}
                  </span>
                )}
                <span className="font-display text-[0.6rem] font-medium uppercase tracking-wide text-muted-foreground/45 transition-colors duration-300 group-hover:text-muted-foreground sm:text-[0.65rem]">
                  {tech}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}