import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { CATEGORIES, EQUIPMENT_ITEMS, SITE_CONFIG, VENUES } from '../data/inventory';
import { Translations } from '../data/translations';

interface HeroProps {
  t: Translations;
}

export function Hero({ t }: HeroProps) {
  return (
    <section
      id="top"
      className="bg-swiss-grid relative overflow-hidden border-b border-hairline dark:border-hairline-dark"
    >
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pt-24">
        {/* Eyebrow coordinate strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-hairline/80 pb-4 font-mono text-xs tracking-wider text-muted dark:border-hairline-dark/80 dark:text-ash">
          <span className="inline-flex items-center gap-2 uppercase">
            <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
            {t.hero.eyebrow}
          </span>
          <span className="hidden sm:inline">{SITE_CONFIG.coordinates}</span>
        </div>

        {/* Main Headline */}
        <div className="max-w-4xl">
          <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-ink dark:text-chalk sm:text-6xl lg:text-[4.25rem]">
            {t.hero.headlineLine1}
            <br />
            <span className="text-muted dark:text-ash">{t.hero.headlineLine2}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted dark:text-ash sm:text-lg">
            {t.hero.subheadline}
          </p>

          {/* Two Clear CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#equipment"
              className="inline-flex items-center gap-2.5 border border-ink bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-signal hover:bg-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal dark:border-chalk dark:bg-chalk dark:text-obsidian dark:hover:border-signal dark:hover:bg-signal dark:hover:text-white"
            >
              <span>{t.hero.ctaEquipment}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#spaces"
              className="inline-flex items-center gap-2.5 border border-hairline bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal dark:border-hairline-dark dark:bg-studio dark:text-chalk dark:hover:border-chalk"
            >
              <span>{t.hero.ctaSpaces}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Swiss Architectural Index Bar */}
        <div className="mt-14 grid grid-cols-2 border border-hairline bg-surface/95 dark:border-hairline-dark dark:bg-studio/95 sm:mt-20 lg:grid-cols-4">
          <div className="border-b border-r border-hairline p-4 dark:border-hairline-dark lg:border-b-0">
            <div className="font-mono text-2xl font-semibold text-ink dark:text-chalk">
              0{CATEGORIES.length}
            </div>
            <div className="mt-1 text-xs text-muted dark:text-ash">{t.hero.statCategoriesLabel}</div>
          </div>
          <div className="border-b border-hairline p-4 dark:border-hairline-dark lg:border-b-0 lg:border-r">
            <div className="font-mono text-2xl font-semibold text-ink dark:text-chalk">
              {EQUIPMENT_ITEMS.length}
            </div>
            <div className="mt-1 text-xs text-muted dark:text-ash">{t.hero.statItemsLabel}</div>
          </div>
          <div className="border-r border-hairline p-4 dark:border-hairline-dark">
            <div className="font-mono text-2xl font-semibold text-ink dark:text-chalk">
              0{VENUES.length}
            </div>
            <div className="mt-1 text-xs text-muted dark:text-ash">{t.hero.statVenuesLabel}</div>
          </div>
          <div className="p-4">
            <div className="font-mono text-2xl font-semibold text-ink dark:text-chalk">SL / EN</div>
            <div className="mt-1 text-xs text-muted dark:text-ash">{t.hero.statCityLabel}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
