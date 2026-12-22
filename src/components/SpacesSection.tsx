import { Building2, MapPin, Maximize2, MessageSquare, Phone, Users } from 'lucide-react';
import { Language, SITE_CONFIG, VENUES, VenueSpace } from '../data/inventory';
import { Translations } from '../data/translations';

interface SpacesSectionProps {
  lang: Language;
  t: Translations;
  onTalkAboutVenue: (venue: VenueSpace) => void;
}

export function SpacesSection({ lang, t, onTalkAboutVenue }: SpacesSectionProps) {
  return (
    <section
      id="spaces"
      className="border-b border-hairline bg-surface py-16 dark:border-hairline-dark dark:bg-studio sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header — Collaborative & Welcoming Tone */}
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-medium tracking-wider">
            <span className="text-signal">{t.spaces.sectionIndex}</span>
            <span className="text-muted dark:text-ash">//</span>
            <span className="text-muted dark:text-ash">{t.spaces.eyebrow}</span>
          </div>

          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink dark:text-chalk sm:text-5xl">
            {t.spaces.title}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-muted dark:text-ash sm:text-lg">
            {t.spaces.subtitle}
          </p>
        </div>

        {/* Two Side-by-Side Venue Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {VENUES.map((venue) => (
            <article
              key={venue.id}
              className="group flex flex-col border border-hairline bg-paper transition-colors hover:border-ink/40 dark:border-hairline-dark dark:bg-obsidian dark:hover:border-chalk/35"
            >
              {/* Venue Architectural Photo Slot */}
              {venue.image ? (
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-hairline dark:border-hairline-dark">
                  <img
                    src={venue.image}
                    alt={venue.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              ) : (
                <div className="bg-swiss-grid relative flex aspect-[16/9] w-full flex-col justify-between border-b border-hairline bg-surface/60 p-5 dark:border-hairline-dark dark:bg-studio/60">
                  <div className="flex items-center justify-between font-mono text-xs text-muted dark:text-ash">
                    <span className="border border-hairline bg-paper px-2 py-0.5 dark:border-hairline-dark dark:bg-obsidian">
                      {venue.code[lang]}
                    </span>
                    <span className="uppercase opacity-75">{venue.address.split(',')[0]}</span>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-2 py-4 text-center">
                    <div className="flex h-12 w-12 items-center justify-center border border-hairline bg-paper text-ink dark:border-hairline-dark dark:bg-obsidian dark:text-chalk">
                      <Building2 className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-muted dark:text-ash">
                      {venue.imagePlaceholderLabel[lang]}
                    </span>
                  </div>

                  <div className="flex items-center justify-between font-mono text-[10px] text-muted/60 dark:text-ash/50">
                    <span>[16:9]</span>
                    <span>KID KIBLA // MARIBOR</span>
                  </div>
                </div>
              )}

              {/* Venue Details */}
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold tracking-tight text-ink dark:text-chalk">
                  {venue.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-signal">{venue.subtitle[lang]}</p>

                <p className="mt-4 text-sm leading-relaxed text-muted dark:text-ash sm:text-base">
                  {venue.description[lang]}
                </p>

                {/* Area / Capacity / Location Metadata */}
                <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-hairline py-4 dark:border-hairline-dark sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <Maximize2
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted dark:text-ash"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-muted dark:text-ash">
                        {t.spaces.areaLabel}
                      </dt>
                      <dd className="text-sm font-medium text-ink dark:text-chalk">
                        {venue.area[lang]}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Users
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted dark:text-ash"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-muted dark:text-ash">
                        {t.spaces.capacityLabel}
                      </dt>
                      <dd className="text-sm font-medium text-ink dark:text-chalk">
                        {venue.capacity[lang]}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:col-span-2">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted dark:text-ash"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[11px] uppercase text-muted dark:text-ash">
                        {t.spaces.locationLabel}
                      </dt>
                      <dd className="text-sm font-medium text-ink dark:text-chalk">
                        {venue.address}
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Ideal Event Formats */}
                <div className="mt-5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-muted dark:text-ash">
                    {t.spaces.idealForLabel}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {venue.idealFor[lang].map((tag) => (
                      <span
                        key={tag}
                        className="border border-hairline bg-surface px-2.5 py-1 text-xs font-medium text-ink dark:border-hairline-dark dark:bg-studio dark:text-chalk"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Collaborative CTAs */}
                <div className="mt-auto flex flex-col gap-2.5 pt-7 sm:flex-row">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 border border-ink bg-ink px-4 py-3 text-xs font-semibold text-white transition-colors hover:border-signal hover:bg-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal dark:border-chalk dark:bg-chalk dark:text-obsidian dark:hover:border-signal dark:hover:bg-signal dark:hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.spaces.ctaCall}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onTalkAboutVenue(venue)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 border border-hairline bg-surface px-4 py-3 text-xs font-semibold text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal dark:border-hairline-dark dark:bg-studio dark:text-chalk dark:hover:border-chalk"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.spaces.ctaTalk}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Collaborative Philosophy Note */}
        <div className="mt-8 border border-hairline bg-paper px-5 py-4 text-sm text-muted dark:border-hairline-dark dark:bg-obsidian dark:text-ash">
          {t.spaces.collaborationNote}
        </div>
      </div>
    </section>
  );
}
