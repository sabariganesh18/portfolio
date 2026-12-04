import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

export default function Projects({ projects, isHighlighted }) {
  return (
    <section
      id="projects"
      className="border-t border-zinc-200/80 bg-band-light py-10 dark:border-zinc-800/80 dark:bg-band-dark sm:py-12"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Featured Work
              </span>
              <div className="mt-2 flex items-center gap-3">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                  Projects
                </h2>
                <span
                  aria-hidden="true"
                  className={`h-0.5 rounded-full bg-emerald-600 transition-all duration-500 ease-out dark:bg-emerald-400 ${
                    isHighlighted ? 'w-12 opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </div>
            </div>
            <p className="max-w-md text-[15px] text-zinc-600 dark:text-zinc-400">
              Full-stack applications built with React.js, Node.js, Tailwind CSS, and AI APIs.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => {
            const isFirst = index === 0;
            return (
              <Reveal key={project.id} delay={index * 100} className="flex">
                <article className="group flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-zinc-900/5 dark:border-zinc-800 dark:bg-surface-dark dark:hover:border-emerald-500/40">
                  <div>
                    <div
                      className={`flex items-center justify-between border-b border-zinc-100 px-7 py-5 dark:border-zinc-800/80 ${
                        isFirst
                          ? 'bg-gradient-to-r from-emerald-50/90 via-teal-50/50 to-transparent dark:from-emerald-950/35 dark:via-teal-950/15'
                          : 'bg-gradient-to-r from-amber-50/90 via-orange-50/40 to-transparent dark:from-amber-950/30 dark:via-orange-950/15'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                          isFirst
                            ? 'bg-emerald-100/90 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                            : 'bg-amber-100/90 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300'
                        }`}
                      >
                        {isFirst ? <Sparkles size={13} /> : <Layers size={13} />}
                        <span>{project.category}</span>
                      </span>

                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-zinc-500 shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:text-emerald-700 dark:bg-zinc-800 dark:text-zinc-400 dark:group-hover:text-emerald-400">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>

                    <div className="p-7">
                      <h3 className="text-xl font-bold text-zinc-900 transition-colors duration-200 group-hover:text-emerald-700 dark:text-zinc-100 dark:group-hover:text-emerald-400">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-[15.5px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {project.description}
                      </p>

                      <ul className="mt-5 space-y-2.5 text-[14.5px] text-zinc-600 dark:text-zinc-400">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                isFirst
                                  ? 'bg-emerald-500 dark:bg-emerald-400'
                                  : 'bg-amber-500 dark:bg-amber-400'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 border-t border-zinc-100 px-7 py-5 dark:border-zinc-800/80">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[13px] font-medium text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-50 hover:text-emerald-800 dark:border-zinc-700/70 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:border-emerald-500/50 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
