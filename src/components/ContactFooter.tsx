import { ArrowUpRight, Mail, MapPin, Moon, Phone, Sun } from 'lucide-react';
import { Language, SITE_CONFIG } from '../data/inventory';
import { Translations } from '../data/translations';

interface ContactFooterProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  t: Translations;
}

export function ContactFooter({
  lang,
  onLangChange,
  theme,
  onToggleTheme,
  t,
}: ContactFooterProps) {
  return (
    <>
      {/* Contact Strip */}
      <section id="contact" className="border-b border-hairline py-16 dark:border-hairline-dark sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-signal">
              {t.contact.sectionIndex}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink dark:text-chalk sm:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mt-3 text-base text-muted dark:text-ash">{t.contact.subtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 border border-hairline bg-surface dark:border-hairline-dark dark:bg-studio sm:grid-cols-2 lg:grid-cols-4">
            {/* Phone */}
            <a
              href={SITE_CONFIG.phoneHref}
              className="group flex flex-col justify-between border-b border-hairline p-6 transition-colors hover:bg-paper dark:border-hairline-dark dark:hover:bg-obsidian sm:border-r lg:border-b-0"
            >
              <div className="flex items-center justify-between text-muted dark:text-ash">
                <span className="font-mono text-xs uppercase">{t.contact.phoneLabel}</span>
                <Phone className="h-4 w-4 transition-colors group-hover:text-signal" aria-hidden="true" />
              </div>
              <div className="mt-5 font-display text-lg font-semibold text-ink dark:text-chalk">
                {SITE_CONFIG.phoneDisplay}
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="group flex flex-col justify-between border-b border-hairline p-6 transition-colors hover:bg-paper dark:border-hairline-dark dark:hover:bg-obsidian lg:border-b-0 lg:border-r"
            >
              <div className="flex items-center justify-between text-muted dark:text-ash">
                <span className="font-mono text-xs uppercase">{t.contact.emailLabel}</span>
                <Mail className="h-4 w-4 transition-colors group-hover:text-signal" aria-hidden="true" />
              </div>
              <div className="mt-5 font-display text-lg font-semibold text-ink dark:text-chalk">
                {SITE_CONFIG.email}
              </div>
            </a>

            {/* Location */}
            <div className="flex flex-col justify-between border-b border-hairline p-6 dark:border-hairline-dark sm:border-b-0 sm:border-r">
              <div className="flex items-center justify-between text-muted dark:text-ash">
                <span className="font-mono text-xs uppercase">{t.contact.locationLabel}</span>
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="mt-5 text-sm font-medium leading-snug text-ink dark:text-chalk">
                {SITE_CONFIG.location[lang]}
              </div>
            </div>

            {/* Parent Site Link */}
            <a
              href={SITE_CONFIG.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between p-6 transition-colors hover:bg-paper dark:hover:bg-obsidian"
            >
              <div className="flex items-center justify-between text-muted dark:text-ash">
                <span className="font-mono text-xs uppercase">{t.contact.parentOrgLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-5 font-display text-lg font-semibold text-ink dark:text-chalk">
                {t.contact.visitParent}
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="bg-surface py-10 dark:bg-studio">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="flex items-center gap-2 font-display text-base font-bold tracking-tight text-ink dark:text-chalk">
              <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
              <span>{SITE_CONFIG.brandName}</span>
            </div>
            <p className="mt-1.5 max-w-md text-xs text-muted dark:text-ash">{t.footer.tagline}</p>
            <p className="mt-2 font-mono text-[11px] text-muted/80 dark:text-ash/70">
              {t.footer.copyright}
            </p>
          </div>

          {/* Quick Language & Theme Controls */}
          <div className="flex items-center gap-3">
            <div
              className="inline-flex items-center border border-hairline bg-paper p-0.5 font-mono text-xs dark:border-hairline-dark dark:bg-obsidian"
              role="group"
              aria-label="Footer language switcher"
            >
              <button
                type="button"
                onClick={() => onLangChange('sl')}
                aria-pressed={lang === 'sl'}
                className={`cursor-pointer px-2 py-1 font-medium transition-colors ${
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
                className={`cursor-pointer px-2 py-1 font-medium transition-colors ${
                  lang === 'en'
                    ? 'bg-ink text-white dark:bg-chalk dark:text-obsidian'
                    : 'text-muted hover:text-ink dark:text-ash dark:hover:text-chalk'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-hairline bg-paper text-ink transition-colors hover:border-ink/40 dark:border-hairline-dark dark:bg-obsidian dark:text-chalk dark:hover:border-chalk/40"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
