import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { FloatingAssistant } from './components/FloatingAssistant';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationHoursSection } from './components/LocationHoursSection';
import { ReadingProgress } from './components/ReadingProgress';
import { ServicesSection } from './components/ServicesSection';
import { useClinicStatus } from './hooks/useClinicStatus';

const THEME_STORAGE_KEY = 'luana-almeida-theme';

function getInitialDarkState(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) !== 'light';
  } catch {
    return true;
  }
}

export default function App() {
  const status = useClinicStatus();
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkState);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', isDark ? '#14110F' : '#FAF8F5');
    }
  }, [isDark]);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#FAF8F5] dark:bg-[#14110F] text-[#1F1A17] dark:text-[#F5EFE8]">
      <ReadingProgress />
      <Header status={status} isDark={isDark} onToggleTheme={handleToggleTheme} />

      <main className="flex-1">
        <Hero status={status} />
        <ServicesSection />
        <AboutSection />
        <LocationHoursSection status={status} />
        <FaqSection />
      </main>

      <Footer />
      <FloatingAssistant status={status} />
    </div>
  );
}
