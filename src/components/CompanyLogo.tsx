import { siEpson, type SimpleIcon } from 'simple-icons';
import { cn } from '@/lib/utils';

/**
 * The logo of the organisation of a role, in a small white tile (so it reads the same in light and dark mode).
 * Order of preference:
 *   1. a picture file named after the role id in src/assets/logos (epson.svg, bangkit.png, xirka.png, gmrt.png, ...),
 *      picked up automatically, so adding a file is all it takes;
 *   2. the Simple Icons mark of the organisation where one exists (only Epson has one);
 *   3. the initials of the organisation, so a role never shows a broken picture.
 */
const files = import.meta.glob('../assets/logos/*.{svg,png,webp,jpg}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

const fileFor = (id: string) => Object.entries(files).find(([path]) => new RegExp(`/${id}\\.[a-z]+$`).test(path))?.[1];

/** Logos drawn as a full square (their own background colour), shown edge to edge. Every other picture gets a little space around it. */
const fullBleed = new Set(['bangkit']);

const brands: Record<string, SimpleIcon> = { epson: siEpson };

const initials = (company: string) =>
  company
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('');

export function CompanyLogo({ id, company, className }: { id: string; company: string; className?: string }) {
  const src = fileFor(id);
  const brand = brands[id];
  return (
    <span
      data-slot="company-logo"
      className={cn('flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white ring-1 ring-border', className)}
      aria-hidden="true"
    >
      {src ? (
        <img src={src} alt="" width={48} height={48} loading="lazy" decoding="async" className={cn('size-full object-contain', !fullBleed.has(id) && 'p-1.5')} />
      ) : brand ? (
        <svg viewBox="0 0 24 24" className="size-9" fill={`#${brand.hex}`} aria-hidden="true">
          <path d={brand.path} />
        </svg>
      ) : (
        <span className="text-sm font-bold text-slate-700">{initials(company)}</span>
      )}
    </span>
  );
}
