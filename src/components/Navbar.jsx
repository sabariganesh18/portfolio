import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'about', href: '#about', label: 'About' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

export default function Navbar({
  name,
  initials,
  isDark,
  onToggleTheme,
  activeSection,
  onSelectSection,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });
  const navRef = useRef(null);
  const linkRefs = useRef({});

  const updateIndicator = () => {
    const navEl = navRef.current;
    const activeEl = linkRefs.current[activeSection];
    if (!navEl || !activeEl) return;

    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    updateIndicator();
  }, [activeSection]);

  useEffect(() => {
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection]);

  const handleNavClick = (id) => {
    onSelectSection?.(id);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-canvas-light/90 backdrop-blur-md transition-colors duration-200 dark:border-zinc-800/80 dark:bg-canvas-dark/90">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:h-[74px] sm:px-8">
        <a
          href="#top"
          onClick={() => handleNavClick('about')}
          className="group inline-flex min-w-0 items-center gap-2.5 text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-base"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-bold text-white transition-all duration-200 group-hover:scale-105 group-hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950 dark:group-hover:bg-emerald-400">
            {initials}
          </span>
          <span className="truncate transition-colors duration-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
            {name}
          </span>
        </a>

        <nav
          ref={navRef}
          className="relative hidden items-center gap-1 rounded-full border border-zinc-200/80 bg-white/80 p-1 shadow-sm dark:border-zinc-800 dark:bg-surface-dark/80 md:flex"
          aria-label="Primary navigation"
        >
          {indicator.ready && (
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${indicator.left - 4}px)`,
                width: `${indicator.width}px`,
              }}
              className="pointer-events-none absolute inset-y-1 left-1 z-0 rounded-full bg-zinc-900 transition-all duration-300 ease-out dark:bg-emerald-500"
            />
          )}

          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`relative z-10 rounded-full px-4 py-1.5 text-[14.5px] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-white dark:text-zinc-950'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle color theme"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-700 active:scale-95 dark:border-zinc-800 dark:bg-surface-dark dark:text-zinc-300 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300"
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-sm transition-all duration-200 hover:text-zinc-900 active:scale-95 dark:border-zinc-800 dark:bg-surface-dark dark:text-zinc-300 dark:hover:text-zinc-100 md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div
        className={`grid transition-all duration-200 ease-out md:hidden ${
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className="border-t border-zinc-200/80 bg-canvas-light/95 px-4 py-3 shadow-lg backdrop-blur-md dark:border-zinc-800/80 dark:bg-canvas-dark/95"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors duration-200 active:scale-[0.99] ${
                      isActive
                        ? 'bg-zinc-900 text-white dark:bg-emerald-500 dark:text-zinc-950'
                        : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/50'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 dark:bg-zinc-950" />
                    )}
                  </a>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
