import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import type { Project } from '@/data/projects';
import type { Architecture } from '@/lib/system-map/types';
import ArchitectureDialog from './system-map/ArchitectureDialog';
import { track } from './system-map/shared';

// El mapa y su JSON solo se descargan cuando alguien se acerca a la tarjeta.
const loadBack = () => import('./system-map/ArchitectureBack');
const ArchitectureBack = lazy(loadBack);

// Controles propios de la tarjeta: conservan su comportamiento.
const OWN_CONTROLS = 'a, button, input, select, textarea, summary, [role="button"]';

const accentMap: Record<Project['accent'], { bg: string; text: string; shadow: string; hex: string }> = {
  lime: { bg: 'bg-neon-magenta', text: 'text-neon-magenta', shadow: 'hover:shadow-glow', hex: '#ff2bd6' },
  electric: { bg: 'bg-neon-ultra', text: 'text-neon-ultra', shadow: 'hover:shadow-[0_0_40px_rgba(122,92,255,0.35)]', hex: '#7a5cff' },
  magenta: { bg: 'bg-neon-pink', text: 'text-neon-pink', shadow: 'hover:shadow-[0_0_40px_rgba(255,95,162,0.35)]', hex: '#ff5fa2' },
};

const statusLabel: Record<Project['status'], string> = {
  live: 'en vivo',
  beta: 'beta',
  wip: 'en proceso',
};

const baseUrl = import.meta.env.BASE_URL.replace(/\/?$/, '/');
const routePath = (path: string) => `${baseUrl}${path.replace(/^\/+/, '')}`;
const assetPath = (path: string) => `${baseUrl}${path.replace(/^\/+/, '')}`;

const stackColor: Record<string, string> = {
  Astro: '#ff2bd6',
  React: '#ff2bd6',
  TS: '#ff2bd6',
  TypeScript: '#ff2bd6',
  Tauri: '#ff2bd6',
  Node: '#b14dff',
  Postgres: '#b14dff',
  WebSockets: '#b14dff',
  Tailwind: '#ff2bd6',
  PWA: '#ff2bd6',
  'Chrome MV3': '#ff2bd6',
  Cloudflare: '#ff5fa2',
  'Durable Objects': '#ff5fa2',
  Docker: '#ff5fa2',
  Supabase: '#ffb3e6',
  pgvector: '#ffb3e6',
  'D3.js': '#ffb3e6',
  Sharp: '#ffb3e6',
};

function chipColor(s: string) {
  return stackColor[s] ?? '#ffffff';
}

export default function ProjectCard({ project, index, hasSystemMap = false }: { project: Project; index: number; hasSystemMap?: boolean }) {
  const a = accentMap[project.accent];
  const displayUrl = project.link?.replace(/^https?:\/\//, '') ?? '';

  const [open, setOpen] = useState<null | { deepLinked: boolean }>(null);
  const [ir, setIr] = useState<Architecture | null>(null);
  const [loadError, setLoadError] = useState(false);
  const request = useRef<Promise<void> | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);

  const load = () => {
    if (!hasSystemMap || request.current) return;
    setLoadError(false);
    loadBack();
    // La intro animada (Remotion) solo existe en escritorio y sin movimiento
    // reducido; si se va a ver, que ya esté descargada al terminar el giro.
    if (window.matchMedia('(min-width: 640px) and (prefers-reduced-motion: no-preference)').matches) {
      void import('./system-map/ArchitectureAssembly');
    }
    request.current = fetch(routePath(`/projects/${project.slug}/architecture.json`))
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then(setIr)
      .catch(() => {
        request.current = null;
        setLoadError(true);
      });
  };

  const openArchitecture = (deepLinked = false) => {
    if (!hasSystemMap || open) return;
    load();
    track('system_map_open', { project: project.slug });
    setOpen({ deepLinked });
  };

  // Toda la tarjeta abre la arquitectura, salvo sus propios enlaces y botones
  // y salvo que el clic sea el final de una selección de texto.
  const onCardClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!hasSystemMap || (e.target as HTMLElement).closest(OWN_CONTROLS)) return;
    if (window.getSelection()?.toString().trim()) return;
    openArchitecture();
  };

  // Enlace directo: /#indexer/arquitectura abre el panel al cargar.
  useEffect(() => {
    if (!hasSystemMap || location.hash !== `#${project.slug}/arquitectura`) return;
    cardRef.current?.scrollIntoView({ block: 'center' });
    const t = window.setTimeout(() => openArchitecture(true), 250);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <article
      id={project.slug}
      className="scroll-mt-28 mb-10 md:mb-14 last:mb-0"
    >
      <div
        ref={cardRef}
        onClick={onCardClick}
        onPointerEnter={load}
        className={`group/card glass-strong exhibit-frame scanlines border-2 border-neon-magenta/30 ${a.shadow} rounded-lg overflow-hidden transition-[box-shadow,transform,border-color] duration-300 ${
          hasSystemMap ? 'cursor-pointer hover:-translate-y-1 hover:border-neon-magenta/70' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          <div className={`p-6 md:p-8 flex flex-col justify-center lg:py-10 ${project.link ? 'lg:col-span-5' : 'lg:col-span-12'}`}>
            <div className="mb-3">
              <span className="plaque">
                SALA 01 · OBRA {String(index + 1).padStart(2, '0')} · {project.stack.slice(0, 2).join(' / ')}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className={`inline-block h-3 w-3 ${a.bg} border border-ink-950 shadow-[0_0_10px_currentColor] ${a.text}`} />
              <span className="chip uppercase">{statusLabel[project.status]}</span>
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="chip"
                  style={{
                    borderColor: `${chipColor(s)}55`,
                    color: chipColor(s),
                  }}
                >
                  <span
                    className="inline-block w-1.5 h-1.5"
                    style={{ backgroundColor: chipColor(s) }}
                  />
                  {s}
                </span>
              ))}
            </div>

            <h3 className={`heading-display text-3xl md:text-5xl ${a.text}`}>
              {project.title}
            </h3>
            <p className="mt-3 text-white/70 text-base md:text-lg leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {project.link && (
            <div className="lg:col-span-7 relative border-t lg:border-t-0 lg:border-l border-white/10 bg-black/25">
              <div className="relative h-full p-4 md:p-6 lg:p-8 flex flex-col justify-start">
                <PreviewFrame
                  href={hasSystemMap ? undefined : project.link}
                  label={`Abrir demo de ${project.title}`}
                  className="group/preview block w-[calc(100%-4px)] rounded-md border border-white/15 bg-ink-950/95 p-2.5 shadow-[0_18px_55px_rgba(0,0,0,0.34)] transition group-hover/card:border-white/35 hover:border-white/35"
                  style={{ boxShadow: `4px 4px 0 0 ${a.hex}` }}
                >
                  <div className="flex items-center justify-between px-1 pb-2 font-mono text-[10px] uppercase tracking-wider">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-neon-pink" />
                      <span className="w-2 h-2 rounded-full bg-neon-blush" />
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: a.hex }}
                      />
                    </div>
                    <span
                      className="px-1.5 py-0.5 border"
                      style={{ borderColor: `${a.hex}55`, color: a.hex }}
                    >
                      demo
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] lg:aspect-[16/11] xl:aspect-[16/10] overflow-hidden rounded border border-white/10 bg-black">
                    {project.previewImage ? (
                      <img
                        src={assetPath(project.previewImage)}
                        alt={`${project.previewLabel ?? 'Captura'} de ${project.title}`}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        sizes="(min-width: 1280px) 520px, (min-width: 1024px) 48vw, 100vw"
                        className="h-full w-full object-cover object-top transition duration-500 group-hover/card:scale-[1.025] group-hover/preview:scale-[1.025]"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:22px_22px] opacity-40" />
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <div className={`font-mono text-[10px] uppercase tracking-[0.2em] ${a.text}`}>
                          {project.previewLabel ?? 'captura real'}
                        </div>
                        <div className="mt-1 truncate text-xs font-mono text-white/55">
                          {displayUrl}
                        </div>
                      </div>
                      {hasSystemMap ? (
                        <span className="chip shrink-0 transition group-hover/card:border-transparent group-hover/card:bg-neon-magenta group-hover/card:text-ink-950">
                          arquitectura <span aria-hidden="true">↻</span>
                        </span>
                      ) : (
                        <span className="chip shrink-0">abrir ↗</span>
                      )}
                    </div>
                  </div>
                </PreviewFrame>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-white/10 p-6 md:p-8">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="label-mono">// arquitectura</div>
            <div
              className="hidden sm:block h-px flex-1"
              style={{ backgroundColor: `${a.hex}55` }}
            />
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {project.architecture.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 px-3.5 py-2.5 glass border border-white/10 hover:border-white/30 transition"
              >
                <span className={`mt-1.5 inline-block w-1.5 h-1.5 shrink-0 ${a.bg}`} />
                <span className="font-mono text-xs text-white/80 leading-relaxed">
                  {step}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href={routePath(`/projects/${project.slug}`)} className="btn-brutal">
              Ver caso completo →
            </a>
            {project.link && (
              <a href={project.link} className="btn-ghost" target="_blank" rel="noreferrer">
                Ver demo ↗
              </a>
            )}
            {project.repo && (
              <a href={project.repo} className="btn-ghost" target="_blank" rel="noreferrer">
                Código ↗
              </a>
            )}
            {hasSystemMap && (
              <button
                ref={openButton}
                type="button"
                onClick={() => openArchitecture()}
                onFocus={load}
                aria-haspopup="dialog"
                className="btn-ghost"
              >
                Ver arquitectura <span aria-hidden="true">↻</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {open && (
        <ArchitectureDialog
          slug={project.slug}
          title={project.title}
          subtitle={ir ? ir.project.summary : project.tagline}
          accentClass={a.text}
          source={cardRef}
          returnFocus={openButton}
          deepLinked={open.deepLinked}
          onClosed={() => setOpen(null)}
        >
          {ir ? (
            <Suspense fallback={<BackSkeleton />}>
              <ArchitectureBack ir={ir} />
            </Suspense>
          ) : loadError ? (
            <div className="py-16 text-center">
              <p className="text-white/60">No se pudo cargar la arquitectura.</p>
              <button type="button" onClick={load} className="btn-ghost mt-4 !px-4 !py-2 text-xs">Reintentar</button>
            </div>
          ) : (
            <BackSkeleton />
          )}
        </ArchitectureDialog>
      )}
    </article>
  );
}

function BackSkeleton() {
  return (
    <div className="grid gap-4 py-2" aria-label="Cargando arquitectura" role="status">
      {[3, 4, 2].map((n, row) => (
        <div key={row} className="flex justify-center gap-3">
          {Array.from({ length: n }, (_, i) => (
            <div key={i} className="h-12 w-32 animate-pulse border border-white/10 bg-white/[0.04]" />
          ))}
        </div>
      ))}
    </div>
  );
}

// La captura: enlace a la demo si no hay mapa; si lo hay, forma parte de la
// superficie pulsable de la tarjeta (el control accesible es el botón).
function PreviewFrame({ href, label, className, style, children }: { href?: string; label: string; className: string; style: CSSProperties; children: ReactNode }) {
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={className} style={style}>
        {children}
      </a>
    );
  }
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}
