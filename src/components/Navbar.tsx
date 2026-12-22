import { useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { Language, SITE_CONFIG } from '../data/inventory';
import { Translations } from '../data/translations';

interface NavbarProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  t: Translations;
}

export function Navbar({ lang, onLangChange, theme, onToggleTheme, t }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#equipment', label: t.nav.equipment },
    { href: '#spaces', label: t.nav.spaces },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-paper/90 backdrop-blur-md dark:border-hairline-dark dark:bg-obsidian/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Lockup + Subtle Parent Link */}
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="#top"
            className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal dark:text-chalk sm:text-xl"
          >
            <span className="inline-block h-2.5 w-2.5 bg-signal transition-transform duration-200 group-hover:scale-110" />
            <span>{SITE_CONFIG.brandName}</span>
          </a>

          <span className="hidden h-4 w-px bg-hairline dark:bg-hairline-dark sm:inline-block" aria-hidden="true" />

          <a
            href={SITE_CONFIG.parentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal dark:text-ash dark:hover:text-chalk sm:inline-flex"
          >
            <span>{t.nav.parentLink}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Desktop Anchor Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal dark:text-ash dark:hover:text-chalk"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Controls: SL | EN + Theme Toggle + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <div
            className="inline-flex items-center border border-hairline bg-surface p-0.5 font-mono text-xs dark:border-hairline-dark dark:bg-studio"
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              onClick={() => onLangChange('sl')}
              aria-pressed={lang === 'sl'}
              className={`cursor-pointer px-2 py-1 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-signal ${
                lang === 'sl'
                  ? 'bg-ink text-white dark:bg-chalk dark:text-obsidian'
                  : 'text-muted hover:text-ink dark:text-ash dark:hover:text-chalk'
              }`}
            >
              SL
            </button>
            <button
              type="button"
              onClick={() => onLangChange('en')}
              aria-pressed={lang === 'en'}
              className={`cursor-pointer px-2 py-1 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-signal ${
                lang === 'en'
                  ? 'bg-ink text-white dark:bg-chalk dark:text-obsidian'
                  : 'text-muted hover:text-ink dark:text-ash dark:hover:text-chalk'
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
            title={theme === 'dark' ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-hairline bg-surface text-ink transition-colors hover:border-ink/40 hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal dark:border-hairline-dark dark:bg-studio dark:text-chalk dark:hover:border-chalk/40 dark:hover:bg-obsidian"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-hairline bg-surface text-ink transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal dark:border-hairline-dark dark:bg-studio dark:text-chalk md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-hairline bg-surface px-4 py-4 dark:border-hairline-dark dark:bg-studio md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-hairline/60 pb-2 text-base font-medium text-ink dark:border-hairline-dark/60 dark:text-chalk"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SITE_CONFIG.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 pt-1 font-mono text-xs text-muted hover:text-ink dark:text-ash dark:hover:text-chalk"
            >
              <span>{t.nav.parentLink}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
