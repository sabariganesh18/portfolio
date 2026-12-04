import { ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import profilePhoto from '../assets/sabari-profile.jpg';
import HeroCanvas from './HeroCanvas';

export default function Hero({ profile, isDark, isHighlighted }) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-canvas-light pb-10 pt-7 dark:bg-canvas-dark sm:pb-14 sm:pt-12"
    >
      {/* Aurora & soft bokeh animation scoped strictly to About section */}
      <HeroCanvas isDark={isDark} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-band-light dark:to-band-dark sm:h-12"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row-reverse md:items-center md:justify-between md:gap-14">
          {/* Static clean framed portrait (centered neatly on mobile, right-aligned on desktop) */}
          <div className="mx-auto w-44 shrink-0 sm:w-52 md:mx-0 md:w-72">
            <div
              className={`overflow-hidden rounded-[22px] border bg-white p-1.5 shadow-sm dark:bg-surface-dark sm:rounded-[24px] sm:p-2 ${
                isHighlighted
                  ? 'border-emerald-500/70 dark:border-emerald-400/60'
                  : 'border-zinc-200/90 dark:border-zinc-800'
              }`}
            >
              <div className="overflow-hidden rounded-[16px] bg-zinc-900 sm:rounded-[17px]">
                <img
                  src={profilePhoto}
                  alt={profile.name}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="animate-fade-up min-w-0 flex-1 text-center md:text-left">
            <div className="mb-3.5 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/85 px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-surface-dark/85 dark:text-zinc-300 sm:mb-5 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[13px]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <MapPin size={13} className="text-emerald-600 dark:text-emerald-400" />
              <span>{profile.location}</span>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <span className="text-emerald-700 dark:text-emerald-400">Open to Work</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              {profile.name}
            </h1>

            <p className="mt-2 text-base font-semibold text-emerald-700 dark:text-emerald-400 sm:mt-3 sm:text-xl">
              {profile.role}
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-left text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300 sm:mt-5 sm:text-[17px] sm:leading-8 md:mx-0">
              {profile.summary}
            </p>

            {/* Primary CTAs: full-width 2-col grid on small phones, inline pills on sm+ */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-4 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-md active:scale-[0.98] dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 sm:px-6 sm:text-[15px]"
              >
                <span>Contact Me</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300/90 bg-white/90 px-4 py-3 text-sm font-medium text-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/60 hover:text-emerald-700 hover:shadow-sm active:scale-[0.98] dark:border-zinc-700 dark:bg-surface-dark/90 dark:text-zinc-200 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300 sm:px-6 sm:text-[15px]"
              >
                <span>Explore Work</span>
              </a>

              <div className="col-span-2 flex items-center justify-center gap-2 pt-1 sm:ml-1 sm:pt-0 md:justify-start">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/80 px-3.5 py-2 text-sm font-medium text-zinc-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-zinc-900 dark:border-zinc-800 dark:bg-surface-dark/80 dark:text-zinc-400 dark:hover:text-zinc-100 sm:border-transparent sm:bg-transparent sm:py-2.5 sm:text-[15px] sm:dark:border-transparent sm:dark:bg-transparent"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>

                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/80 px-3.5 py-2 text-sm font-medium text-zinc-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-zinc-900 dark:border-zinc-800 dark:bg-surface-dark/80 dark:text-zinc-400 dark:hover:text-zinc-100 sm:border-transparent sm:bg-transparent sm:py-2.5 sm:text-[15px] sm:dark:border-transparent sm:dark:bg-transparent"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email Sabari Ganesh"
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/80 px-3.5 py-2 text-sm font-medium text-zinc-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-zinc-900 dark:border-zinc-800 dark:bg-surface-dark/80 dark:text-zinc-400 dark:hover:text-zinc-100 sm:border-transparent sm:bg-transparent sm:py-2.5 sm:text-[15px] sm:dark:border-transparent sm:dark:bg-transparent"
                >
                  <Mail size={16} />
                  <span>Email</span>
                </a>
              </div>
            </div>

            <div className="mt-7 grid max-w-xl grid-cols-3 divide-x divide-zinc-200/90 border-t border-zinc-200/90 pt-5 text-left dark:divide-zinc-800 dark:border-zinc-800 sm:mt-10 sm:pt-6">
              <div className="pr-2.5 sm:pr-4">
                <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500 sm:text-xs">
                  Education
                </div>
                <div className="mt-1 text-xs font-semibold text-zinc-800 dark:text-zinc-200 sm:text-sm">
                  MCA (2025–27)
                </div>
              </div>
              <div className="px-2.5 sm:px-4">
                <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500 sm:text-xs">
                  Internship
                </div>
                <div className="mt-1 text-xs font-semibold text-zinc-800 dark:text-zinc-200 sm:text-sm">
                  NIDI Tech
                </div>
              </div>
              <div className="pl-2.5 sm:pl-4">
                <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500 sm:text-xs">
                  Core Stack
                </div>
                <div className="mt-1 text-xs font-semibold text-zinc-800 dark:text-zinc-200 sm:text-sm">
                  React · Node
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
