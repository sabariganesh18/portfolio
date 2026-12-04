import { ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import profilePhoto from '../assets/sabari-profile.jpg';
import HeroCanvas from './HeroCanvas';

export default function Hero({ profile, isDark, isHighlighted }) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-canvas-light pb-12 pt-10 dark:bg-canvas-dark sm:pb-14 sm:pt-14"
    >
      {/* Aurora & soft bokeh animation scoped strictly to About section */}
      <HeroCanvas isDark={isDark} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-b from-transparent to-band-light dark:to-band-dark"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
        <div className="flex flex-col gap-12 md:flex-row-reverse md:items-center md:justify-between md:gap-14">
          {/* Static clean framed portrait */}
          <div className="w-52 shrink-0 self-start sm:w-60 md:w-72 md:self-center">
            <div
              className={`overflow-hidden rounded-[24px] border bg-white p-2 shadow-sm dark:bg-surface-dark ${
                isHighlighted
                  ? 'border-emerald-500/70 dark:border-emerald-400/60'
                  : 'border-zinc-200/90 dark:border-zinc-800'
              }`}
            >
              <div className="overflow-hidden rounded-[17px] bg-zinc-900">
                <img
                  src={profilePhoto}
                  alt={profile.name}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="animate-fade-up min-w-0 flex-1">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/85 px-3.5 py-1.5 text-[13px] font-medium text-zinc-700 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-surface-dark/85 dark:text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <MapPin size={13} className="text-emerald-600 dark:text-emerald-400" />
              <span>{profile.location}</span>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <span className="text-emerald-700 dark:text-emerald-400">Open to Opportunities</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              {profile.name}
            </h1>

            <p className="mt-3 text-lg font-semibold text-emerald-700 dark:text-emerald-400 sm:text-xl">
              {profile.role}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:text-[17px] sm:leading-8">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-[15px] font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-md active:scale-[0.98] dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
              >
                <span>Contact Me</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300/90 bg-white/90 px-6 py-3 text-[15px] font-medium text-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/60 hover:text-emerald-700 hover:shadow-sm active:scale-[0.98] dark:border-zinc-700 dark:bg-surface-dark/90 dark:text-zinc-200 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300"
              >
                <span>Explore Work</span>
              </a>

              <div className="flex flex-wrap items-center gap-1 sm:ml-2">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-[15px] font-medium text-zinc-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/90 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100"
                >
                  <Github size={17} />
                  <span>GitHub</span>
                </a>

                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-[15px] font-medium text-zinc-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/90 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100"
                >
                  <Linkedin size={17} />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email Sabari Ganesh"
                  className="hidden items-center gap-1.5 rounded-full px-3.5 py-2.5 text-[15px] font-medium text-zinc-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/90 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100 sm:inline-flex"
                >
                  <Mail size={17} />
                  <span>Email</span>
                </a>
              </div>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-zinc-200/90 border-t border-zinc-200/90 pt-6 dark:divide-zinc-800 dark:border-zinc-800">
              <div className="pr-4">
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Education
                </div>
                <div className="mt-1 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  MCA (2025–27)
                </div>
              </div>
              <div className="px-4">
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Internship
                </div>
                <div className="mt-1 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  NIDI Tech
                </div>
              </div>
              <div className="pl-4">
                <div className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Core Stack
                </div>
                <div className="mt-1 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  React · Node · MySQL
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
