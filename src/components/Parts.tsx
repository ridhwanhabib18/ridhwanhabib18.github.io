import { useId, type CSSProperties } from 'react';
import { Link } from '@/components/TransitionLink';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useI18n } from '@/i18n';
import { profile } from '@/content/profile';
import { AppIcon, IconTile, skillIcon, type IconName } from '@/components/icons';
import { BrandIcon, skillBrand } from '@/components/brand-skill-icons';
import type { DiagramDef, Metric, Project } from '@/content/types';
import type { PersonalProject } from '@/content/personal-projects';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { container, h2 } from '@/lib/ui';
import type { ReactNode } from 'react';

export function Section({ id, title, lead, action, children, className, icon }: { id: string; title: string; icon?: IconName; lead?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn('py-12 sm:py-14', className)} aria-labelledby={id}>
      <div className={container}>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id={id} className={cn(h2, icon && 'flex items-center gap-3')}>
              {icon && <IconTile name={icon} size="sm" />}
              {title}
            </h2>
            {lead && <p className="mt-2 max-w-2xl text-muted-foreground">{lead}</p>}
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}

export function MetricBadge({ type }: { type: Metric['type'] }) {
  const { t } = useI18n();
  return (
    <Badge variant={type === 'actual' ? 'success' : 'warning'}>
      <AppIcon name={type === 'actual' ? 'check' : 'target'} />
      {t(`badge.${type}`)}
    </Badge>
  );
}

export function MetricRow({ m }: { m: Metric }) {
  const { l } = useI18n();
  return (
    <li className="flex flex-wrap items-start gap-x-3 gap-y-1">
      <MetricBadge type={m.type} />
      <span>
        <strong>{l(m.value)}</strong> <span className="text-muted-foreground">· {l(m.label)}</span>
      </span>
    </li>
  );
}

export function StackChips({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {items.map((s) => (
        <li key={s}>
          <Badge variant="secondary" className="font-mono text-[0.7rem] font-normal whitespace-normal text-left">
            {s}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

/** The official logo of a technology when there is one, otherwise a generic icon chosen from its name. */
function SkillGlyph({ name, className }: { name: string; className: string }) {
  const brand = skillBrand(name);
  return brand ? <BrandIcon icon={brand} className={className} /> : <AppIcon name={skillIcon(name)} className={cn(className, 'text-primary')} />;
}

/** Skills as pills with a small icon: a lift and a brighter border on hover (not with reduced motion), and the same rise-in as the other lists. */
export function SkillChips({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('reveal-items flex flex-wrap gap-2', className)}>
      {items.map((s) => (
        <li key={s}>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-left font-mono text-xs transition-all duration-200 hover:scale-105 hover:border-primary/60 hover:bg-primary/10 motion-reduce:transition-none motion-reduce:hover:scale-100">
            <SkillGlyph name={s} className="size-3.5" />
            {s}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The few technologies a reader most wants to see first: large chips above the full skill list. */
export function CoreSkills({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <div className={className}>
      <h3 className="mb-2 text-xs font-semibold tracking-widest text-primary uppercase">{t('about.core')}</h3>
      <ul className="flex flex-wrap gap-2">
        {profile.coreSkills.map((s) => (
          <li key={s} className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 font-mono text-sm font-semibold transition-all duration-200 hover:scale-105 hover:border-primary/70 hover:bg-primary/15 motion-reduce:transition-none motion-reduce:hover:scale-100">
            <SkillGlyph name={s} className="size-4" />
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  const { t, l, path } = useI18n();
  const lead = p.metrics[0];
  return (
    <Card className="lift group relative h-full gap-3">
      <CardHeader className="flex-row items-center justify-between">
        <Badge variant={p.kind === 'delivered' ? 'default' : 'outline'}>
          <AppIcon name={p.kind === 'delivered' ? 'delivered' : 'contributed'} />
          {t(`badge.${p.kind}`)}
        </Badge>
        {p.year && (
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <AppIcon name="calendar" className="size-3.5" />
            {p.year}
          </span>
        )}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <h3 className="text-lg leading-snug font-semibold">
          <Link to={path(`/work/${p.slug}`)} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-[3px] focus-visible:after:ring-ring/60">
            {l(p.title)}
          </Link>
        </h3>
        <p className="text-sm text-muted-foreground">{l(p.summary)}</p>
        {lead ? (
          <div className="rounded-xl border bg-background/50 p-3">
            <MetricBadge type={lead.type} />
            <strong className="text-gradient mt-2 block text-xl leading-tight">{l(lead.value)}</strong>
            <span className="mt-1 block text-sm text-muted-foreground">{l(p.proofLabel ?? lead.label)}</span>
          </div>
        ) : (
          <p className="text-xs font-medium text-muted-foreground">{`${t('card.role')}: ${l(p.role)}`}</p>
        )}
        <StackChips items={p.stack.slice(0, 4)} className="mt-auto pt-1" />
        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary" aria-hidden="true">
          {t('cta.readCase')}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </CardContent>
    </Card>
  );
}

const COL_W = 268;
const ROW_H = 92;
const BOX_W = 200;
const BOX_H = 54;

/**
 * Colours of the architecture diagrams follow the design system of the Cocoon AI diagram skill: a dark slate panel with a faint grid, one colour per kind
 * of component (client = frontend cyan, service = backend emerald, data = database violet, external = cloud amber), a monospace font, and rose for sign-in flows.
 * The panel stays dark in the light theme, like a figure in a technical document.
 */
const nodeStyle = {
  client: { fill: 'rgba(8, 51, 68, 0.4)', stroke: '#22d3ee' },
  service: { fill: 'rgba(6, 78, 59, 0.4)', stroke: '#34d399' },
  data: { fill: 'rgba(76, 29, 149, 0.4)', stroke: '#a78bfa' },
  external: { fill: 'rgba(120, 53, 15, 0.3)', stroke: '#fbbf24' },
} as const;

const AUTH_EDGE = /sign-in|login|oidc|auth|token|cookie/i;

/** "api: ASP.NET Core" and "Mosquitto (MQTT, TLS)" become a name and a smaller sublabel. */
const splitLabel = (label: string): [string, string | undefined] => {
  const colon = label.indexOf(': ');
  if (colon > 0) return [label.slice(0, colon), label.slice(colon + 2)];
  const paren = label.indexOf(' (');
  if (paren > 0 && label.endsWith(')')) return [label.slice(0, paren), label.slice(paren + 2, -1)];
  return [label, undefined];
};
const clip = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1)}…` : text);

const chipKind = {
  client: 'border-primary/60 bg-primary/10',
  data: 'border-success/60 bg-success/10',
  external: 'border-warning/60 bg-warning/10',
  service: 'border-border bg-secondary',
} as const;

/** Phone-sized view of the diagram: a list of connections instead of a sideways-scrolling picture. Kept for screen readers on larger screens. */
function DiagramList({ def, title }: { def: DiagramDef; title: string }) {
  const node = (id: string) => def.nodes.find((n) => n.id === id)!;
  const chip = (id: string) => {
    const n = node(id);
    return <span className={cn('rounded-md border px-2 py-0.5 text-xs font-medium break-words', chipKind[n.kind ?? 'service'])}>{n.label}</span>;
  };
  return (
    <div className="sm:sr-only">
      <ul aria-label={title} className="space-y-2.5 rounded-xl border bg-card p-4">
        {def.edges.map((e, i) => (
          <li key={i} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            {chip(e.from)}
            <span aria-hidden="true" className="text-muted-foreground">
              →
            </span>
            {chip(e.to)}
            {e.label && <span className="font-mono text-xs text-muted-foreground">({e.label})</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Architecture diagram drawn from data, in the Cocoon AI diagram style. */
export function Diagram({ def, title }: { def: DiagramDef; title: string }) {
  const gridId = `grid-${useId().replace(/:/g, '')}`;
  const maxCol = Math.max(...def.nodes.map((n) => n.col));
  const maxRow = Math.max(...def.nodes.map((n) => n.row));
  const width = (maxCol + 1) * COL_W;
  const height = (maxRow + 1) * ROW_H + 8;
  const pos = (id: string) => {
    const n = def.nodes.find((x) => x.id === id)!;
    return { x: n.col * COL_W + (COL_W - BOX_W) / 2, y: n.row * ROW_H + 8 };
  };
  return (
    <>
      <DiagramList def={def} title={title} />
      <figure className="diagram-figure hidden overflow-x-auto rounded-xl border border-slate-800 bg-[#020617] p-3 sm:block">
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={title} width="100%" className="h-auto min-w-[34rem] font-mono">
          <defs>
            <pattern id={gridId} width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width={width} height={height} fill="#020617" />
          <rect width={width} height={height} fill={`url(#${gridId})`} />
          {def.nodes.map((n) => {
            const p = pos(n.id);
            const st = nodeStyle[n.kind ?? 'service'];
            const [name, sub] = splitLabel(n.label);
            const cx = p.x + BOX_W / 2;
            return (
              <g key={n.id} className="diagram-node">
                <rect x={p.x} y={p.y} width={BOX_W} height={BOX_H} rx="6" fill="#0f172a" />
                <rect x={p.x} y={p.y} width={BOX_W} height={BOX_H} rx="6" fill={st.fill} stroke={st.stroke} strokeWidth="1.5" />
                <text x={cx} y={sub ? p.y + 23 : p.y + BOX_H / 2 + 4} textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">
                  {clip(name, 26)}
                </text>
                {sub && (
                  <text x={cx} y={p.y + 40} textAnchor="middle" fill="#94a3b8" fontSize="9">
                    {clip(sub, 34)}
                  </text>
                )}
                <title>{n.label}</title>
              </g>
            );
          })}
          {def.edges.map((e, i) => {
            const a = pos(e.from);
            const b = pos(e.to);
            const ax = a.x + BOX_W / 2;
            const ay = a.y + BOX_H / 2;
            const bx = b.x + BOX_W / 2;
            const by = b.y + BOX_H / 2;
            const dx = bx - ax;
            const dy = by - ay;
            const horizontal = Math.abs(dx) >= Math.abs(dy);
            const sx = horizontal ? ax + Math.sign(dx) * (BOX_W / 2) : ax;
            const sy = horizontal ? ay : ay + Math.sign(dy) * (BOX_H / 2);
            const ex = horizontal ? bx - Math.sign(dx) * (BOX_W / 2) : bx;
            const ey = horizontal ? by : by - Math.sign(dy) * (BOX_H / 2);
            // arrow head as a plain triangle (not an SVG marker) so it can appear after its line has been drawn
            const len = Math.hypot(ex - sx, ey - sy) || 1;
            const ux = (ex - sx) / len;
            const uy = (ey - sy) / len;
            const tip = `${ex},${ey} ${ex - ux * 9 - uy * 4.5},${ey - uy * 9 + ux * 4.5} ${ex - ux * 9 + uy * 4.5},${ey - uy * 9 - ux * 4.5}`;
            const colour = e.label && AUTH_EDGE.test(e.label) ? '#fb7185' : '#64748b';
            // each connection is drawn in turn as the figure scrolls into view (see .diagram-edge in globals.css)
            const start = (i * 30) / def.edges.length;
            const edgeTiming = { '--s': `${start}%`, '--e': `${start + 15}%` } as CSSProperties;
            return (
              <g key={i} className="diagram-edge" style={edgeTiming}>
                <line x1={sx} y1={sy} x2={ex} y2={ey} pathLength={1} stroke={colour} strokeWidth="1.5" />
                <polygon points={tip} className="diagram-tip" fill={colour} />
                {e.label && (
                  <text x={(sx + ex) / 2} y={(sy + ey) / 2 - 5} textAnchor="middle" fill="#94a3b8" stroke="#020617" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke" fontSize="9">
                    {e.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </figure>
    </>
  );
}

export function PersonalProjectCard({ p }: { p: PersonalProject }) {
  const { t, l, path } = useI18n();
  return (
    <Card className="lift group relative h-full gap-3">
      <img
        src={`${import.meta.env.BASE_URL}projects/${p.slug}/${p.cover.file}`}
        alt={l(p.cover.alt)}
        width={p.cover.width}
        height={p.cover.height}
        loading="lazy"
        decoding="async"
        className="-mt-5 aspect-[16/9] w-full rounded-t-2xl border-b object-cover object-top"
      />
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">
            <AppIcon name="user" />
            {t('badge.personal')}
          </Badge>
          <Badge variant={p.state === 'done' ? 'success' : 'warning'}>
            <AppIcon name={p.state === 'done' ? 'check' : 'progress'} />
            {t(`state.${p.state}`)}
          </Badge>
        </div>
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <AppIcon name="calendar" className="size-3.5" />
          {p.year}
        </span>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <h3 className="text-lg leading-snug font-semibold">
          <Link to={path(`/work/${p.slug}`)} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-[3px] focus-visible:after:ring-ring/60">
            {l(p.title)}
          </Link>
        </h3>
        <p className="text-sm text-muted-foreground">{l(p.summary)}</p>
        <p className="rounded-xl border bg-background/50 p-3 text-sm">{l(p.status)}</p>
        <p className="text-xs font-medium text-muted-foreground">{`${t('card.role')}: ${l(p.role)}`}</p>
        <StackChips items={p.cardStack} className="mt-auto pt-1" />
        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary" aria-hidden="true">
          {t('cta.readProject')}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </CardContent>
    </Card>
  );
}

/**
 * The education entry, with the university emblem on a light tile (the emblem is dark blue, so it needs one on the dark theme).
 * `compact` is one short block for the Experience timeline; `card` matches the certification cards on About.
 */
export function EducationEntry({ variant = 'compact', className }: { variant?: 'compact' | 'card'; className?: string }) {
  const { l, t } = useI18n();
  const e = profile.education;
  const logo = (box: string, img: string, px: number) => (
    <span className={cn('flex shrink-0 items-center justify-center rounded-lg bg-white ring-1 ring-border', box)}>
      <img src={`${import.meta.env.BASE_URL}${e.logo}`} alt="" width={px} height={px} loading="lazy" decoding="async" className={img} />
    </span>
  );

  if (variant === 'card') {
    return (
      <Card className={cn('silhouette-tugu lift relative overflow-hidden', className)}>
        <CardContent className="relative flex flex-col gap-4 sm:flex-row sm:items-start">
          <span className="self-center sm:self-start">{logo('size-28 p-2', 'size-24', 96)}</span>
          <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
            <h3 className="text-lg leading-snug font-semibold">{e.school}</h3>
            <p className="font-medium text-primary">{l(e.degree)}</p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
              <dt className="text-muted-foreground">{t('edu.period')}</dt>
              <dd>{e.period}</dd>
              <dt className="text-muted-foreground">{t('edu.location')}</dt>
              <dd>{e.location}</dd>
              <dt className="text-muted-foreground">{t('edu.gpa')}</dt>
              <dd>{e.gpa}</dd>
            </dl>
            <a
              href={e.thesisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              {t('edu.thesis')}
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={cn('flex items-center gap-3', className)}>
      {logo('size-12 p-1', 'size-10', 40)}
      <div className="min-w-0">
        <h3 className="leading-snug font-semibold">{e.school}</h3>
        <p className="text-sm font-medium text-primary">{l(e.degree)}</p>
        <p className="text-xs text-muted-foreground">{`${e.period} · ${e.location} · ${t('edu.gpa')} ${e.gpa}`}</p>
      </div>
    </div>
  );
}
