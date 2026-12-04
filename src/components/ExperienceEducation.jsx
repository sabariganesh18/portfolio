import { Briefcase, GraduationCap } from 'lucide-react';
import Reveal from './Reveal';

export default function ExperienceEducation({ internship, education, isHighlighted }) {
  return (
    <section
      id="experience"
      className="border-t border-zinc-200/80 bg-canvas-light py-9 dark:border-zinc-800/80 dark:bg-canvas-dark sm:py-12"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-7 sm:flex-row sm:items-end sm:gap-3">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Journey
              </span>
              <div className="mt-1.5 flex items-center gap-3 sm:mt-2">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                  Experience &amp; Education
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
              Practical internship experience combined with my academic background in computer applications.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-12 md:gap-8">
          <Reveal delay={60} className="md:col-span-6">
            <div className="h-full rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg dark:border-zinc-800 dark:bg-surface-dark sm:rounded-3xl sm:p-8">
              <div className="mb-5 flex items-center gap-2.5 sm:mb-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <Briefcase size={17} />
                </span>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Internship Experience
                </h3>
              </div>

              <div className="space-y-6">
                {internship.map((item) => (
                  <div key={item.company}>
                    <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {item.duration}
                    </span>

                    <h4 className="mt-3 text-lg font-bold text-zinc-900 dark:text-zinc-100 sm:mt-3.5 sm:text-xl">
                      {item.role}
                    </h4>
                    <p className="mt-0.5 text-[14.5px] font-semibold text-emerald-700 dark:text-emerald-400 sm:text-[15px]">
                      {item.company}
                    </p>

                    <p className="mt-3 text-[14.5px] leading-relaxed text-zinc-600 dark:text-zinc-300 sm:mt-3.5 sm:text-[15px]">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2 text-[14px] text-zinc-600 dark:text-zinc-400 sm:text-[14.5px]">
                      {item.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-50 hover:text-emerald-800 dark:border-zinc-700/70 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:text-emerald-300 sm:px-3 sm:text-[13px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={130} className="md:col-span-6">
            <div className="h-full rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg dark:border-zinc-800 dark:bg-surface-dark sm:rounded-3xl sm:p-8">
              <div className="mb-5 flex items-center gap-2.5 sm:mb-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                  <GraduationCap size={18} />
                </span>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Education
                </h3>
              </div>

              <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {education.map((edu) => (
                  <div key={edu.degree} className="group py-3.5 first:pt-0 last:pb-0 sm:py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {edu.period}
                      </span>
                      {edu.status ? (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          {edu.status}
                        </span>
                      ) : null}
                    </div>
                    <h4 className="mt-1.5 text-[15px] font-semibold text-zinc-900 transition-colors duration-200 group-hover:text-emerald-700 dark:text-zinc-100 dark:group-hover:text-emerald-400 sm:text-base">
                      {edu.degree}
                    </h4>
                    <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400 sm:text-[14.5px]">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
