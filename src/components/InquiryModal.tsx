import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, Phone, Wrench, X } from 'lucide-react';
import { EquipmentItem, Language, SITE_CONFIG, VenueSpace } from '../data/inventory';
import { Translations } from '../data/translations';

export type InquiryContext =
  | { kind: 'equipment'; item: EquipmentItem }
  | { kind: 'venue'; venue: VenueSpace };

interface InquiryModalProps {
  context: InquiryContext | null;
  lang: Language;
  t: Translations;
  onClose: () => void;
}

export function InquiryModal({ context, lang, t, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [dates, setDates] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!context) return;

    setCopied(false);
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [context, onClose]);

  if (!context) return null;

  const isEquipment = context.kind === 'equipment';
  const subjectLabel = isEquipment ? context.item.name[lang] : context.venue.name;
  const requiresTechnician = isEquipment && Boolean(context.item.requiresTechnician);

  const buildSummaryText = () => {
    const lines = [
      isEquipment
        ? lang === 'sl'
          ? `Povpraševanje za opremo: ${subjectLabel}`
          : `Equipment Inquiry: ${subjectLabel}`
        : lang === 'sl'
          ? `Dogodek v prostoru: ${subjectLabel}`
          : `Event Collaboration Inquiry: ${subjectLabel}`,
      requiresTechnician
        ? lang === 'sl'
          ? 'Opomba: Samo s tehnikom KIBLA2LAB'
          : 'Note: With KIBLA2LAB Technician Only'
        : '',
      name ? `${t.modal.nameLabel}: ${name}` : '',
      org ? `${t.modal.orgLabel}: ${org}` : '',
      dates ? `${t.modal.datesLabel}: ${dates}` : '',
      notes ? `\n${t.modal.notesLabel}:\n${notes}` : '',
    ].filter(Boolean);

    return lines.join('\n');
  };

  const mailtoSubject = encodeURIComponent(
    `[KIBLA2LAB] ${isEquipment ? (lang === 'sl' ? 'Povpraševanje' : 'Inquiry') : lang === 'sl' ? 'Dogodek' : 'Event'} — ${subjectLabel}`,
  );
  const mailtoBody = encodeURIComponent(buildSummaryText());
  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto border border-hairline bg-surface shadow-2xl dark:border-hairline-dark dark:bg-studio">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-hairline p-5 dark:border-hairline-dark sm:p-6">
          <div>
            <span className="font-mono text-[11px] font-medium tracking-wider text-signal">
              {isEquipment ? t.modal.equipmentBadge : t.modal.eventBadge}
            </span>
            <h3
              id="inquiry-modal-title"
              className="mt-1 font-display text-xl font-bold text-ink dark:text-chalk"
            >
              {isEquipment ? t.modal.equipmentTitle : t.modal.eventTitle}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-hairline text-muted transition-colors hover:border-ink hover:text-ink focus-visible:outline-2 focus-visible:outline-signal dark:border-hairline-dark dark:text-ash dark:hover:border-chalk dark:hover:text-chalk"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-4 p-5 sm:p-6">
          {/* Pre-filled Subject Banner */}
          <div className="border border-hairline bg-paper p-3.5 dark:border-hairline-dark dark:bg-obsidian">
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted dark:text-ash">
              {t.modal.selectedLabel}
            </div>
            <div className="mt-0.5 font-display text-base font-bold text-ink dark:text-chalk">
              {subjectLabel}
            </div>
          </div>

          {requiresTechnician && (
            <div className="flex items-start gap-2.5 border border-tech-amber/40 bg-tech-amber/10 p-3 text-xs leading-relaxed text-amber-950 dark:border-tech-amber-dark/40 dark:bg-tech-amber-dark/15 dark:text-amber-200">
              <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-tech-amber dark:text-tech-amber-dark" aria-hidden="true" />
              <span>{t.modal.technicianNotice}</span>
            </div>
          )}

          {/* Optional Quick Details Form */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="inq-name"
                className="mb-1 block font-mono text-[11px] uppercase text-muted dark:text-ash"
              >
                {t.modal.nameLabel}
              </label>
              <input
                id="inq-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.modal.namePlaceholder}
                className="w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none dark:border-hairline-dark dark:bg-obsidian dark:text-chalk dark:focus:border-chalk"
              />
            </div>

            <div>
              <label
                htmlFor="inq-dates"
                className="mb-1 block font-mono text-[11px] uppercase text-muted dark:text-ash"
              >
                {t.modal.datesLabel}
              </label>
              <input
                id="inq-dates"
                type="text"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                placeholder={t.modal.datesPlaceholder}
                className="w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none dark:border-hairline-dark dark:bg-obsidian dark:text-chalk dark:focus:border-chalk"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="inq-org"
              className="mb-1 block font-mono text-[11px] uppercase text-muted dark:text-ash"
            >
              {t.modal.orgLabel}
            </label>
            <input
              id="inq-org"
              type="text"
              value={org}
              onChange={(e) => setOrg(e.target.value)}
              placeholder={t.modal.orgPlaceholder}
              className="w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none dark:border-hairline-dark dark:bg-obsidian dark:text-chalk dark:focus:border-chalk"
            />
          </div>

          <div>
            <label
              htmlFor="inq-notes"
              className="mb-1 block font-mono text-[11px] uppercase text-muted dark:text-ash"
            >
              {t.modal.notesLabel}
            </label>
            <textarea
              id="inq-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isEquipment ? t.modal.notesPlaceholderEquipment : t.modal.notesPlaceholderEvent
              }
              className="w-full resize-none border border-hairline bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none dark:border-hairline-dark dark:bg-obsidian dark:text-chalk dark:focus:border-chalk"
            />
          </div>

          {/* Primary Actions */}
          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
            <a
              href={mailtoHref}
              className="inline-flex flex-1 items-center justify-center gap-2 border border-ink bg-ink px-4 py-3 text-xs font-semibold text-white transition-colors hover:border-signal hover:bg-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal dark:border-chalk dark:bg-chalk dark:text-obsidian dark:hover:border-signal dark:hover:bg-signal dark:hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.modal.openEmailClient}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center justify-center gap-2 border border-hairline bg-paper px-4 py-3 text-xs font-semibold text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal dark:border-hairline-dark dark:bg-obsidian dark:text-chalk dark:hover:border-chalk"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>{t.modal.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.modal.copySummary}</span>
                </>
              )}
            </button>
          </div>

          {/* Direct Phone Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4 text-xs text-muted dark:border-hairline-dark dark:text-ash">
            <span>{t.modal.orCallDirectly}</span>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono font-semibold text-ink hover:text-signal dark:text-chalk dark:hover:text-signal"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
