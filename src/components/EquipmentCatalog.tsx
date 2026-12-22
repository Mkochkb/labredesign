import { useMemo, useState } from 'react';
import { ArrowUpRight, RotateCcw, Search, Wrench, X } from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  EQUIPMENT_ITEMS,
  EquipmentItem,
  Language,
} from '../data/inventory';
import { Translations } from '../data/translations';
import { CategoryIcon, EquipmentVisual } from './CategoryIcon';

interface EquipmentCatalogProps {
  lang: Language;
  t: Translations;
  onInquireEquipment: (item: EquipmentItem) => void;
}

export function EquipmentCatalog({ lang, t, onInquireEquipment }: EquipmentCatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Filter items by search query (matches across BOTH SL and EN names, summaries, specs, brand, category, and keywords)
  const searchMatchedItems = useMemo(() => {
    if (!normalizedQuery) return EQUIPMENT_ITEMS;

    return EQUIPMENT_ITEMS.filter((item) => {
      const category = CATEGORIES.find((c) => c.id === item.categoryId);
      const haystack = [
        item.brand,
        item.name.sl,
        item.name.en,
        item.summary.sl,
        item.summary.en,
        ...item.specs.sl,
        ...item.specs.en,
        ...item.keywords,
        category?.name.sl ?? '',
        category?.name.en ?? '',
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  // Counts per category respecting the current search query
  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      '3d-scanning': 0,
      'cameras-video': 0,
      'displays-projection': 0,
      'audio-microphones': 0,
      'lighting-production': 0,
    };
    for (const item of searchMatchedItems) {
      counts[item.categoryId] += 1;
    }
    return counts;
  }, [searchMatchedItems]);

  // Final visible items after applying category filter
  const visibleItems = useMemo(() => {
    if (selectedCategory === 'all') return searchMatchedItems;
    return searchMatchedItems.filter((item) => item.categoryId === selectedCategory);
  }, [searchMatchedItems, selectedCategory]);

  // Group visible items by category in canonical order
  const groupedSections = useMemo(() => {
    return CATEGORIES.map((category) => ({
      category,
      items: visibleItems.filter((item) => item.categoryId === category.id),
    })).filter((group) => group.items.length > 0);
  }, [visibleItems]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  return (
    <section
      id="equipment"
      className="border-b border-hairline py-16 dark:border-hairline-dark sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 dark:border-hairline-dark lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-signal">
              {t.equipment.sectionIndex}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink dark:text-chalk sm:text-4xl">
              {t.equipment.title}
            </h2>
            <p className="mt-3 text-base text-muted dark:text-ash">{t.equipment.subtitle}</p>
          </div>
          <div className="font-mono text-xs text-muted dark:text-ash">
            {t.equipment.showingResults(visibleItems.length, EQUIPMENT_ITEMS.length)}
          </div>
        </div>

        {/* Search Bar + Category Filter Pills */}
        <div className="mt-8 space-y-4">
          {/* Live Search Input */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted dark:text-ash"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.equipment.searchPlaceholder}
              aria-label={t.equipment.searchPlaceholder}
              className="w-full border border-hairline bg-surface py-3.5 pl-11 pr-11 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-ink focus:outline-none dark:border-hairline-dark dark:bg-studio dark:text-chalk dark:placeholder:text-ash/60 dark:focus:border-chalk"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.equipment.searchClear}
                className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-signal dark:text-ash dark:hover:text-chalk"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Category Filter Pills with Live Counts */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label={t.equipment.title}
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
                selectedCategory === 'all'
                  ? 'border-ink bg-ink text-white dark:border-chalk dark:bg-chalk dark:text-obsidian'
                  : 'border-hairline bg-surface text-muted hover:border-ink/40 hover:text-ink dark:border-hairline-dark dark:bg-studio dark:text-ash dark:hover:border-chalk/40 dark:hover:text-chalk'
              }`}
            >
              <span>{t.equipment.allCategories}</span>
              <span
                className={`font-mono text-[11px] ${
                  selectedCategory === 'all' ? 'opacity-80' : 'text-muted/70 dark:text-ash/70'
                }`}
              >
                {searchMatchedItems.length}
              </span>
            </button>

            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              const count = categoryCounts[category.id];
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
                    isSelected
                      ? 'border-ink bg-ink text-white dark:border-chalk dark:bg-chalk dark:text-obsidian'
                      : 'border-hairline bg-surface text-muted hover:border-ink/40 hover:text-ink dark:border-hairline-dark dark:bg-studio dark:text-ash dark:hover:border-chalk/40 dark:hover:text-chalk'
                  }`}
                >
                  <CategoryIcon categoryId={category.id} className="h-3.5 w-3.5" />
                  <span>{category.name[lang]}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      isSelected ? 'opacity-80' : 'text-muted/70 dark:text-ash/70'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Equipment Sections OR Empty State */}
        {groupedSections.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center border border-dashed border-hairline bg-surface px-6 py-16 text-center dark:border-hairline-dark dark:bg-studio">
            <div className="flex h-12 w-12 items-center justify-center border border-hairline bg-paper text-muted dark:border-hairline-dark dark:bg-obsidian dark:text-ash">
              <Search className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-ink dark:text-chalk">
              {t.equipment.emptyTitle}
            </h3>
            <p className="mt-2 max-w-md text-sm text-muted dark:text-ash">
              {t.equipment.emptyDescription}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 border border-ink bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-signal hover:bg-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal dark:border-chalk dark:bg-chalk dark:text-obsidian dark:hover:border-signal dark:hover:bg-signal dark:hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.equipment.resetFilters}</span>
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-14">
            {groupedSections.map(({ category, items }) => (
              <div key={category.id}>
                {/* Category Heading Strip */}
                <div className="mb-6 flex flex-col justify-between gap-2 border-b border-hairline pb-3 dark:border-hairline-dark sm:flex-row sm:items-end">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center border border-hairline bg-surface text-ink dark:border-hairline-dark dark:bg-studio dark:text-chalk">
                      <CategoryIcon categoryId={category.id} className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-signal">{category.code}</span>
                        <h3 className="font-display text-xl font-bold tracking-tight text-ink dark:text-chalk">
                          {category.name[lang]}
                        </h3>
                      </div>
                      <p className="mt-0.5 text-sm text-muted dark:text-ash">
                        {category.description[lang]}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-xs text-muted dark:text-ash">
                    {t.equipment.formatItemCount(items.length)}
                  </span>
                </div>

                {/* Equipment Cards Grid */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <article
                      key={item.id}
                      className="group flex flex-col border border-hairline bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/40 hover:shadow-sm dark:border-hairline-dark dark:bg-studio dark:hover:border-chalk/35"
                    >
                      {/* 16:10 Image or Technical Placeholder */}
                      <EquipmentVisual
                        categoryId={item.categoryId}
                        categoryCode={category.code}
                        image={item.image}
                        alt={item.name[lang]}
                        photoSlotLabel={t.equipment.photoSlotLabel}
                        requiresTechnician={item.requiresTechnician}
                      />

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col p-5">
                        {/* Brand + Special Status Badges */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted dark:text-ash">
                            {item.brand}
                          </span>

                          {item.requiresTechnician && (
                            <span
                              title={t.equipment.technicianTooltip}
                              className="inline-flex items-center gap-1.5 border border-tech-amber/40 bg-tech-amber/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-900 dark:border-tech-amber-dark/50 dark:bg-tech-amber-dark/20 dark:text-amber-300"
                            >
                              <Wrench className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>{t.equipment.technicianBadge}</span>
                            </span>
                          )}

                          {!item.requiresTechnician && item.availabilityTag && (
                            <span className="inline-flex items-center border border-hairline bg-paper px-2 py-0.5 font-mono text-[10px] font-medium text-muted dark:border-hairline-dark dark:bg-obsidian dark:text-ash">
                              {item.availabilityTag[lang]}
                            </span>
                          )}
                        </div>

                        {/* Item Name */}
                        <h4 className="mt-2.5 font-display text-lg font-bold leading-snug text-ink dark:text-chalk">
                          {item.name[lang]}
                        </h4>

                        {/* Concise 1-line Summary */}
                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted dark:text-ash">
                          {item.summary[lang]}
                        </p>

                        {/* 2–3 Compact Spec Tags */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {item.specs[lang].map((spec) => (
                            <span
                              key={spec}
                              className="border border-hairline bg-paper px-2 py-0.5 font-mono text-[11px] text-ink/80 dark:border-hairline-dark dark:bg-obsidian dark:text-chalk/80"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>

                        {/* Card Footer Action */}
                        <div className="mt-auto pt-5">
                          <button
                            type="button"
                            onClick={() => onInquireEquipment(item)}
                            className="inline-flex w-full cursor-pointer items-center justify-between border border-hairline bg-paper px-3.5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal dark:border-hairline-dark dark:bg-obsidian dark:text-chalk dark:hover:border-chalk dark:hover:bg-chalk dark:hover:text-obsidian"
                          >
                            <span>{t.equipment.inquireButton}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
