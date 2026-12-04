import { Award, Languages, Users } from 'lucide-react';
import Reveal from './Reveal';

const ISSUER_STYLES = [
  'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  'bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
  'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  'bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
];

export default function Credentials({ certifications, softSkills, languages }) {
  return (
    <section
      id="certifications"
      className="border-t border-zinc-200/80 bg-canvas-light py-9 dark:border-zinc-800/80 dark:bg-canvas-dark sm:py-12"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-7 sm:flex-row sm:items-end sm:gap-3">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Credentials
              </span>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:mt-2 sm:text-3xl">
                Certifications &amp; Strengths
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
              Verified coursework across full-stack web development, Python, and AI fundamentals.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {certifications.map((cert, index) => (
            <Reveal key={cert.title} delay={index * 60} className="flex">
              <article className="group w-full rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-md dark:border-zinc-800 dark:bg-surface-dark sm:rounded-3xl sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      ISSUER_STYLES[index % ISSUER_STYLES.length]
                    }`}
                  >
                    {cert.issuer}
                  </span>
                  <Award
                    size={18}
                    className="text-zinc-400 transition-transform duration-300 group-hover:scale-110 group-hover:text-emerald-600 dark:text-zinc-500 dark:group-hover:text-emerald-400"
                  />
                </div>

                <h3 className="mt-3.5 text-[15.5px] font-semibold leading-snug text-zinc-900 dark:text-zinc-100 sm:mt-4 sm:text-[17px]">
                  {cert.title}
                </h3>

                <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                  {cert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-[12.5px] font-medium text-zinc-700 transition-colors duration-150 hover:border-emerald-400/60 hover:bg-emerald-50 hover:text-emerald-800 dark:border-zinc-700/70 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-300 sm:px-3 sm:text-[13px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="mt-5 grid gap-5 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-surface-dark sm:mt-6 sm:grid-cols-2 sm:divide-x sm:divide-zinc-100 sm:rounded-3xl sm:p-7 dark:sm:divide-zinc-800">
            <div className="sm:pr-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
                  <Users size={17} />
                </span>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Soft Skills
                </h3>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-zinc-200/80 bg-zinc-50 px-3 py-1 text-[13px] font-medium text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800 dark:border-zinc-700/70 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:bg-sky-950/40 dark:hover:text-sky-300 sm:px-3.5 sm:py-1.5 sm:text-[13.5px]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-100 pt-4 dark:border-zinc-800 sm:border-t-0 sm:pl-6 sm:pt-0">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                  <Languages size={17} />
                </span>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Languages
                </h3>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2 sm:mt-4">
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-amber-200/80 bg-amber-50/70 px-3.5 py-1 text-[13px] font-medium text-amber-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-100/80 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300 sm:px-4 sm:py-1.5 sm:text-[13.5px]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
