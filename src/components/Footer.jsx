import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

function FooterCompanion() {
  const containerRef = useRef(null);
  const headGroupRef = useRef(null);
  const pupilsRef = useRef(null);
  const bodyGlideRef = useRef(null);
  const waveTimerRef = useRef(null);
  const [isWaving, setIsWaving] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const target = { px: 0, py: 0, hx: 0, hy: 0, tilt: 0, glide: 0 };
    const current = { px: 0, py: 0, hx: 0, hy: 0, tilt: 0, glide: 0 };
    let frameId = null;

    const handlePointerMove = (event) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const dx = event.clientX - cx;
      const dy = event.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);

      const pupilMag = Math.min(1, dist / 180) * 3.8;
      target.px = Math.cos(angle) * pupilMag;
      target.py = Math.sin(angle) * pupilMag;

      const faceMag = Math.min(1, dist / 240) * 2.5;
      target.hx = Math.cos(angle) * faceMag;
      target.hy = Math.sin(angle) * faceMag;

      target.tilt = Math.max(-7, Math.min(7, (dx / 260) * 7));
      target.glide = Math.max(-14, Math.min(14, (dx / 300) * 14));
    };

    const handlePointerLeave = () => {
      target.px = 0;
      target.py = 0;
      target.hx = 0;
      target.hy = 0;
      target.tilt = 0;
      target.glide = 0;
    };

    const animate = () => {
      const ease = 0.12;
      current.px += (target.px - current.px) * ease;
      current.py += (target.py - current.py) * ease;
      current.hx += (target.hx - current.hx) * ease;
      current.hy += (target.hy - current.hy) * ease;
      current.tilt += (target.tilt - current.tilt) * ease;
      current.glide += (target.glide - current.glide) * ease;

      if (pupilsRef.current) {
        pupilsRef.current.style.transform = `translate(${current.px.toFixed(2)}px, ${current.py.toFixed(2)}px)`;
      }
      if (headGroupRef.current) {
        headGroupRef.current.style.transform = `translate(${current.hx.toFixed(2)}px, ${current.hy.toFixed(2)}px) rotate(${current.tilt.toFixed(2)}deg)`;
      }
      if (bodyGlideRef.current) {
        bodyGlideRef.current.style.transform = `translateX(${current.glide.toFixed(2)}px)`;
      }

      frameId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    frameId = window.requestAnimationFrame(animate);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  const handleTapWave = () => {
    setIsWaving(true);
    if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
    waveTimerRef.current = setTimeout(() => setIsWaving(false), 1400);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsWaving(true)}
      onMouseLeave={() => setIsWaving(false)}
      onClick={handleTapWave}
      title="Hi! Tap or move cursor around"
      className="no-print relative flex h-16 w-20 shrink-0 cursor-pointer select-none items-center justify-center sm:h-20 sm:w-24"
    >
      <div
        ref={bodyGlideRef}
        className="animate-bot-float flex items-center justify-center will-change-transform"
      >
        <svg
          width="66"
          height="66"
          viewBox="0 0 84 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="sm:h-[74px] sm:w-[74px]"
        >
          <ellipse
            cx="42"
            cy="77"
            rx="18"
            ry="3.5"
            className="fill-zinc-300/70 dark:fill-zinc-800/90"
          />

          <rect
            x="27"
            y="49"
            width="30"
            height="22"
            rx="10"
            className="fill-white stroke-zinc-300 dark:fill-zinc-800 dark:stroke-zinc-700"
            strokeWidth="2"
          />
          <circle
            cx="42"
            cy="60"
            r="3.2"
            className="fill-emerald-500 dark:fill-emerald-400"
          />

          <g className={isWaving ? 'animate-bot-wave' : ''}>
            <rect
              x="14"
              y="47"
              width="10"
              height="14"
              rx="5"
              className="fill-white stroke-zinc-300 dark:fill-zinc-800 dark:stroke-zinc-700"
              strokeWidth="2"
            />
          </g>

          <rect
            x="60"
            y="51"
            width="10"
            height="14"
            rx="5"
            className="fill-white stroke-zinc-300 dark:fill-zinc-800 dark:stroke-zinc-700"
            strokeWidth="2"
          />

          <g ref={headGroupRef} style={{ transformOrigin: '42px 36px' }}>
            <line
              x1="42"
              y1="14"
              x2="42"
              y2="7"
              className="stroke-zinc-400 dark:stroke-zinc-600"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle
              cx="42"
              cy="6"
              r="3.2"
              className={`transition-colors duration-200 ${
                isWaving
                  ? 'fill-amber-400'
                  : 'fill-emerald-500 dark:fill-emerald-400'
              }`}
            />

            <rect
              x="19"
              y="14"
              width="46"
              height="36"
              rx="14"
              className="fill-white stroke-zinc-300 dark:fill-zinc-800 dark:stroke-zinc-700"
              strokeWidth="2"
            />

            <rect
              x="24"
              y="19"
              width="36"
              height="25"
              rx="9"
              className="fill-zinc-900 dark:fill-zinc-950"
            />

            <g ref={pupilsRef} className="animate-bot-blink">
              <circle
                cx="34.5"
                cy="30"
                r={isWaving ? '3.3' : '3'}
                className="fill-emerald-400 transition-all duration-150"
              />
              <circle
                cx="49.5"
                cy="30"
                r={isWaving ? '3.3' : '3'}
                className="fill-emerald-400 transition-all duration-150"
              />
              <circle cx="35.6" cy="28.9" r="1" fill="#ffffff" opacity="0.85" />
              <circle cx="50.6" cy="28.9" r="1" fill="#ffffff" opacity="0.85" />
            </g>

            <path
              d={isWaving ? 'M37 36.5 Q42 40.5 47 36.5' : 'M38 37 Q42 39.2 46 37'}
              stroke="#34d399"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

export default function Footer({ profile }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(1);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const ringRadius = 18;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - scrollProgress);

  return (
    <footer className="border-t border-zinc-200/80 bg-canvas-light dark:border-zinc-800/80 dark:bg-canvas-dark">
      <div className="mx-auto max-w-5xl px-4 py-7 sm:px-8 sm:py-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 sm:gap-4">
            <FooterCompanion />

            <div className="min-w-0">
              <span className="text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-base">
                {profile.name}
              </span>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 sm:mt-1 sm:text-sm">
                {profile.role} · {profile.location}
              </p>
            </div>
          </div>

          <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
            <div className="flex items-center gap-2">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-700 dark:border-zinc-800 dark:bg-surface-dark dark:text-zinc-300 dark:hover:text-emerald-400 sm:h-9 sm:w-9"
              >
                <Github size={16} />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-700 dark:border-zinc-800 dark:bg-surface-dark dark:text-zinc-300 dark:hover:text-sky-400 sm:h-9 sm:w-9"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400 hover:text-amber-700 dark:border-zinc-800 dark:bg-surface-dark dark:text-zinc-300 dark:hover:text-amber-400 sm:h-9 sm:w-9"
              >
                <Mail size={16} />
              </a>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              title="Back to top"
              className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:text-emerald-700 active:scale-95 dark:bg-surface-dark dark:text-zinc-200 dark:hover:text-emerald-400"
            >
              <svg className="absolute inset-0 h-10 w-10 -rotate-90" viewBox="0 0 40 40">
                <circle
                  cx="20"
                  cy="20"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-zinc-200 dark:text-zinc-800"
                />
                <circle
                  cx="20"
                  cy="20"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="text-emerald-600 transition-all duration-150 dark:text-emerald-400"
                />
              </svg>
              <ArrowUp
                size={15}
                className="relative z-10 transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-1.5 border-t border-zinc-200/70 pt-4 text-center text-xs text-zinc-500 dark:border-zinc-800/70 dark:text-zinc-400 sm:mt-6 sm:flex-row sm:pt-5 sm:text-left">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Built with React.js, Tailwind CSS &amp; Node.js</span>
        </div>
      </div>
    </footer>
  );
}
