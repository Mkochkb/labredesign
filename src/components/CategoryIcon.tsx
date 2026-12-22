import { Box, Lightbulb, Mic, Monitor, Video } from 'lucide-react';
import { CategoryId } from '../data/inventory';

interface CategoryIconProps {
  categoryId: CategoryId;
  className?: string;
}

export function CategoryIcon({ categoryId, className = 'h-4 w-4' }: CategoryIconProps) {
  switch (categoryId) {
    case '3d-scanning':
      return <Box className={className} aria-hidden="true" />;
    case 'cameras-video':
      return <Video className={className} aria-hidden="true" />;
    case 'displays-projection':
      return <Monitor className={className} aria-hidden="true" />;
    case 'audio-microphones':
      return <Mic className={className} aria-hidden="true" />;
    case 'lighting-production':
      return <Lightbulb className={className} aria-hidden="true" />;
  }
}

interface EquipmentVisualProps {
  categoryId: CategoryId;
  categoryCode: string;
  image?: string;
  alt: string;
  photoSlotLabel: string;
  requiresTechnician?: boolean;
}

export function EquipmentVisual({
  categoryId,
  categoryCode,
  image,
  alt,
  photoSlotLabel,
  requiresTechnician,
}: EquipmentVisualProps) {
  if (image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-paper dark:border-hairline-dark dark:bg-obsidian">
        <img
          src={image}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="bg-micro-grid relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-hairline bg-paper/70 p-4 dark:border-hairline-dark dark:bg-obsidian/80">
      {/* Top corner technical markers */}
      <div className="flex items-center justify-between font-mono text-[11px] tracking-wider text-muted dark:text-ash">
        <span>CAT/{categoryCode}</span>
        <span className="uppercase opacity-70">{photoSlotLabel}</span>
      </div>

      {/* Centered crisp category visual emblem */}
      <div className="flex items-center justify-center py-2">
        <div
          className={`flex h-14 w-14 items-center justify-center border transition-transform duration-200 group-hover:scale-105 ${
            requiresTechnician
              ? 'border-tech-amber/50 bg-tech-amber/10 text-tech-amber dark:border-tech-amber-dark/50 dark:bg-tech-amber-dark/15 dark:text-tech-amber-dark'
              : 'border-hairline bg-surface text-ink dark:border-hairline-dark dark:bg-studio dark:text-chalk'
          }`}
        >
          <CategoryIcon categoryId={categoryId} className="h-6 w-6 stroke-[1.75]" />
        </div>
      </div>

      {/* Subtle architectural crosshair corner ticks */}
      <div className="flex items-center justify-between font-mono text-[10px] text-muted/60 dark:text-ash/50">
        <span>+</span>
        <span>K2L</span>
        <span>+</span>
      </div>
    </div>
  );
}
