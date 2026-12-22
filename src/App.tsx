import { useEffect, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { EquipmentCatalog } from './components/EquipmentCatalog';
import { Hero } from './components/Hero';
import { InquiryContext, InquiryModal } from './components/InquiryModal';
import { Navbar } from './components/Navbar';
import { SpacesSection } from './components/SpacesSection';
import { Language } from './data/inventory';
import { TRANSLATIONS } from './data/translations';

const THEME_STORAGE_KEY = 'kibla2lab-theme';
const LANG_STORAGE_KEY = 'kibla2lab-lang';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'sl';
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'sl' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'sl';
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [inquiryContext, setInquiryContext] = useState<InquiryContext | null>(null);

  const t = TRANSLATIONS[lang];

  // Sync dark mode class on <html> and persist in localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Sync <html lang> and page title on language change
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, t.metaTitle]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-paper text-ink transition-colors duration-200 dark:bg-obsidian dark:text-chalk">
      <Navbar
        lang={lang}
        onLangChange={setLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        t={t}
      />

      <main>
        <Hero t={t} />
        <EquipmentCatalog
          lang={lang}
          t={t}
          onInquireEquipment={(item) => setInquiryContext({ kind: 'equipment', item })}
        />
        <SpacesSection
          lang={lang}
          t={t}
          onTalkAboutVenue={(venue) => setInquiryContext({ kind: 'venue', venue })}
        />
      </main>

      <ContactFooter
        lang={lang}
        onLangChange={setLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        t={t}
      />

      <InquiryModal
        context={inquiryContext}
        lang={lang}
        t={t}
        onClose={() => setInquiryContext(null)}
      />
    </div>
  );
}
