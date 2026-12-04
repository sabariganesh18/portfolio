import { useEffect, useRef, useState } from 'react';
import Contact from './components/Contact';
import Credentials from './components/Credentials';
import ExperienceEducation from './components/ExperienceEducation';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar, { NAV_ITEMS } from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { resumeData } from './data/resumeData';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [activeSection, setActiveSection] = useState('about');
  const [arrivedSection, setArrivedSection] = useState(null);
  const manualLockUntilRef = useRef(0);
  const arrivalTimerRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const updateActiveFromScroll = () => {
      if (Date.now() < manualLockUntilRef.current) return;

      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 48) {
        setActiveSection('contact');
        return;
      }

      const offset = 115;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveFromScroll);
  }, []);

  const handleSelectSection = (id) => {
    manualLockUntilRef.current = Date.now() + 750;
    setActiveSection(id);
    setArrivedSection(id);
    if (arrivalTimerRef.current) {
      clearTimeout(arrivalTimerRef.current);
    }
    arrivalTimerRef.current = setTimeout(() => {
      setArrivedSection(null);
    }, 900);
  };

  return (
    <div
      id="top"
      className="min-h-screen overflow-x-hidden bg-canvas-light text-zinc-900 dark:bg-canvas-dark dark:text-zinc-100"
    >
      <Navbar
        name={resumeData.profile.name}
        initials={resumeData.profile.initials}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
      />

      <main>
        <Hero
          profile={resumeData.profile}
          isDark={isDark}
          isHighlighted={arrivedSection === 'about'}
        />
        <Projects projects={resumeData.projects} isHighlighted={arrivedSection === 'projects'} />
        <ExperienceEducation
          internship={resumeData.internship}
          education={resumeData.education}
          isHighlighted={arrivedSection === 'experience'}
        />
        <Skills categories={resumeData.skillCategories} isHighlighted={arrivedSection === 'skills'} />
        <Credentials
          certifications={resumeData.certifications}
          softSkills={resumeData.softSkills}
          languages={resumeData.languages}
        />
        <Contact profile={resumeData.profile} isHighlighted={arrivedSection === 'contact'} />
      </main>

      <Footer profile={resumeData.profile} />
    </div>
  );
}
