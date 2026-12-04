import { Code2, Cpu, Database, Globe, Server, Wrench } from 'lucide-react';
import Reveal from './Reveal';

const CATEGORY_META = {
  frontend: {
    icon: Code2,
    badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    hoverBorder: 'hover:border-emerald-400/60 dark:hover:border-emerald-500/50',
    pillHover:
      'hover:border-emerald-400/70 hover:bg-emerald-50 hover:text-emerald-800 dark:hover:bg-emerald-950/50 dark:hover:text-emerald-300',
  },
  backend: {
    icon: Server,
    badge: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
    hoverBorder: 'hover:border-sky-400/60 dark:hover:border-sky-500/50',
    pillHover:
      'hover:border-sky-400/70 hover:bg-sky-50 hover:text-sky-800 dark:hover:bg-sky-950/50 dark:hover:text-sky-300',
  },
  database: {
    icon: Database,
    badge: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    hoverBorder: 'hover:border-amber-400/60 dark:hover:border-amber-500/50',
    pillHover:
      'hover:border-amber-400/70 hover:bg-amber-50 hover:text-amber-800 dark:hover:bg-amber-950/50 dark:hover:text-amber-300',
  },
  api: {
    icon: Globe,
    badge: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300',
    hoverBorder: 'hover:border-teal-400/60 dark:hover:border-teal-500/50',
    pillHover:
      'hover:border-teal-400/70 hover:bg-teal-50 hover:text-teal-800 dark:hover:bg-teal-950/50 dark:hover:text-teal-300',
  },
  tools: {
    icon: Wrench,
    badge: 'bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300',
    hoverBorder: 'hover:border-orange-400/60 dark:hover:border-orange-500/50',
    pillHover:
      'hover:border-orange-400/70 hover:bg-orange-50 hover:text-orange-800 dark:hover:bg-orange-950/50 dark:hover:text-orange-300',
  },
  concepts: {
    icon: Cpu,
    badge: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
    hoverBorder: 'hover:border-rose-400/60 dark:hover:border-rose-500/50',
    pillHover:
      'hover:border-rose-400/70 hover:bg-rose-50 hover:text-rose-800 dark:hover:bg-rose-950/50 dark:hover:text-rose-300',
  },
};

export default function Skills({ categories, isHighlighted }) {
  return (
    <section
      id="skills"
      className="border-t border-zinc-200/80 bg-band-light py-9 dark:border-zinc-800/80 dark:bg-band-dark sm:py-12"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-7 sm:flex-row sm:items-end sm:gap-3">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Capabilities
              </span>
              <div className="mt-1.5 flex items-center gap-3 sm:mt-2">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                  Technical Skills
                </h2>
                <span
                  aria-hidden="true"
                  className={`h-0.5 rounded-full bg-emerald-600 transition-all duration-500 ease-out dark:bg-emerald-400 ${
                    isHighlighted ? 'w-12 opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </div>
            </div>
            <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
              Technologies and engineering fundamentals I work with across frontend and backend.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {categories.map((category, index) => {
            const meta = CATEGORY_META[category.id] || CATEGORY_META.frontend;
            const Icon = meta.icon;

            return (
              <Reveal key={category.id} delay={index * 60} className="flex">
                <div
                  className={`group w-full rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-surface-dark sm:rounded-3xl sm:p-6 ${meta.hoverBorder}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 sm:h-10 sm:w-10 sm:rounded-2xl ${meta.badge}`}
                    >
                      <Icon size={17} />
                    </span>
                    <h3 className="text-[15.5px] font-semibold text-zinc-900 dark:text-zinc-100 sm:text-base">
                      {category.label}
                    </h3>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-full border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-[13px] font-medium text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 dark:border-zinc-700/70 dark:bg-zinc-800/70 dark:text-zinc-300 sm:px-3 sm:py-1.5 sm:text-[13.5px] ${meta.pillHover}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
