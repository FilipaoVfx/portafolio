import { electoral } from '@/data/electoral';

const baseUrl = import.meta.env.BASE_URL.replace(/\/?$/, '/');
const assetPath = (path: string) => `${baseUrl}${path.replace(/^\/+/, '')}`;

const achievements = [
  {
    title: 'Equipo ganador',
    eyebrow: 'Hackathon Talento Tech',
    src: '/ganadorv1.webp',
    alt: 'Equipo ganador del hackathon Talento Tech en inteligencia artificial',
    className: 'lg:col-span-7 rotate-[-0.7deg]',
    imageClassName: 'max-h-[360px]',
  },
  {
    title: 'Premio recibido',
    eyebrow: 'Ganador',
    src: '/ganadorv3.webp',
    alt: 'Juan Felipe González sosteniendo el premio del hackathon',
    className: 'lg:col-span-5 rotate-[1deg]',
    imageClassName: 'achievement-photo--repair max-h-[360px]',
  },
];

const impactPoints = [
  'ETL con fuentes de comportamiento, transacciones y leads',
  'Scoring de leads, churn y valor potencial',
  'Supabase como capa operativa de datos',
];

const stack = ['ETL Pipeline', 'XGBoost', 'Random Forest', 'Data Augmentation', 'Supabase'];

const sentimentCards = [
  {
    title: 'Extracción',
    front: 'YouTube API',
    back: 'Captura comentarios masivos y los convierte en una base limpia para análisis.',
  },
  {
    title: 'Lenguaje',
    front: 'NLP',
    back: 'Procesa lenguaje coloquial, ruido social y polaridad para detectar percepción real.',
  },
  {
    title: 'Decisión',
    front: 'Audience insights',
    back: 'Expone patrones de crisis, engagement y reputación para actuar con criterio.',
  },
];

export default function TimelineGraph() {
  return (
    <section id="logros" className="relative pt-8 md:pt-14 pb-0 scroll-mt-24 overflow-hidden">
      <div className="absolute inset-x-0 top-10 h-px bg-gradient-to-r from-transparent via-neon-magenta/55 to-transparent shadow-[0_0_12px_rgba(255,43,214,0.5)]" />
      <span aria-hidden="true" className="absolute left-1/2 top-10 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-magenta shadow-[0_0_12px_#ff2bd6]" />
      <div className="mx-auto max-w-6xl px-6 sm:px-8 md:px-12 lg:px-14">
        <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="plaque">SALA 03 · LÍNEA DE TIEMPO</span>
            <h2 className="heading-display text-3xl md:text-5xl mt-3">
              Trayectoria y reconocimiento
            </h2>
          </div>
          <p className="lg:col-span-4 text-white/62 leading-relaxed">
            Un logro competitivo convertido en evidencia técnica: diseño de
            datos, modelado predictivo y decisiones de producto bajo presión.
          </p>
        </div>

        <div className="relative achievement-editorial border-y border-white/10 py-6 md:py-8">
          <div className="absolute left-4 top-0 -translate-y-1/2 bg-neon-magenta px-3 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-ink-950 shadow-[3px_3px_0_0_#22102b]">
            hackathon / IA
          </div>
          <div className="grid auto-rows-auto gap-5 lg:grid-cols-12 lg:items-stretch">
            <article className="achievement-bento lg:col-span-5 lg:row-span-2">
              <h3 className="heading-display mt-3 text-2xl md:text-4xl leading-tight">
                Ecosistema Predictivo ETL: de datos brutos a inteligencia comercial.
              </h3>
              <p className="mt-5 text-white/72 leading-relaxed">
                Desarrollamos un pipeline integral de ciencia de datos que unifica
                comportamiento, transacciones y leads en Supabase para construir
                una visión 360 del ciclo de vida del cliente.
              </p>
              <p className="mt-4 text-white/62 leading-relaxed">
                La solución combina scoring de leads, predicción de churn y
                estimación de valor potencial para convertir datos comerciales
                complejos en priorización accionable.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="border border-white/10 bg-white/[0.04] p-4">
                  <div className="heading-display text-4xl text-neon-magenta">92%</div>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                    precisión leads
                  </div>
                </div>
                <div className="border border-white/10 bg-white/[0.04] p-4">
                  <div className="heading-display text-4xl text-neon-ultra">3</div>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                    modelos IA
                  </div>
                </div>
              </div>
            </article>

            <article className="achievement-bento lg:col-span-7">
              <div className="grid gap-4 md:grid-cols-3">
                {impactPoints.map((point, index) => (
                  <div key={point} className="border-l-2 border-neon-magenta/70 bg-black/20 p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-ultra">
                      0{index + 1}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-white/72">{point}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {stack.map((item) => (
                  <span className="chip" key={item}>{item}</span>
                ))}
              </div>
            </article>

            {achievements.map((item) => (
              <figure
                key={item.src}
                className={`achievement-paper group relative overflow-hidden border-2 border-white/75 bg-ink-950 p-2.5 shadow-[8px_8px_0_0_rgba(255,255,255,0.72)] transition duration-300 hover:rotate-0 hover:-translate-y-1 ${item.className}`}
              >
                <div className="relative overflow-hidden border-2 border-black bg-ink-950">
                  <img
                    src={assetPath(item.src)}
                    alt={item.alt}
                    loading="lazy"
                    className={`h-full min-h-[220px] w-full object-cover opacity-95 contrast-105 saturate-95 transition duration-500 group-hover:scale-[1.015] group-hover:opacity-100 ${item.imageClassName ?? ''}`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(8,9,14,0.36))]" />
                </div>
                <figcaption className="flex flex-col gap-1 border-t border-neon-magenta/40 bg-ink-950 px-3 py-3 text-white sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-ultra/80">
                    {item.eyebrow}
                  </span>
                  <span className="heading-display text-lg leading-none text-white/90">
                    {item.title}
                  </span>
                </figcaption>
              </figure>
            ))}
            <div className="lg:col-span-7 flex flex-col justify-center gap-4 border-l-2 border-neon-magenta/70 bg-black/20 px-5 py-4 text-white/72 md:flex-row md:items-center md:justify-between">
              <p className="max-w-3xl leading-relaxed">
                La competencia fue realizada el 21 de noviembre de 2025 en Armenia,
                Quindío.
              </p>
              <div className="font-mono text-xs uppercase tracking-[0.22em] text-neon-ultra">
                1er puesto
              </div>
            </div>
            <article className="achievement-bento lg:col-span-12">
              <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
                <div className="relative overflow-hidden exhibit-frame bg-ink-950 p-2.5 lg:col-span-5 min-h-[260px]">
                  <img
                    src={assetPath('/presentacionv2.webp')}
                    alt="Presentación del analizador de sentimiento para YouTube"
                    loading="lazy"
                    className="h-full min-h-[240px] w-full object-cover opacity-95 contrast-105 saturate-95"
                  />
                  <div className="pointer-events-none absolute inset-2.5 bg-[linear-gradient(180deg,transparent_55%,rgba(8,9,14,0.62))]" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-3 border-t border-neon-magenta/40 bg-ink-950 px-3 py-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-neon-ultra">
                      demo pública
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/55">
                      NLP
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="chip">comunicación técnica</span>
                    <span className="chip">python data science</span>
                    <span className="chip">youtube api</span>
                  </div>
                  <h3 className="heading-display mt-4 text-2xl md:text-4xl leading-tight">
                    Sentiment Intelligence: convirtiendo feedback masivo en lectura de audiencia.
                  </h3>
                  <p className="mt-4 max-w-2xl text-white/70 leading-relaxed">
                    Construí un analizador que transforma comentarios de YouTube
                    en señales accionables de percepción pública, útil para medir
                    reputación, reacción a contenido y riesgos tempranos.
                  </p>
                  <p className="mt-4 max-w-2xl text-white/60 leading-relaxed">
                    Lo llevé hasta el caso más difícil que se me ocurrió: una
                    elección que pasa de seis candidatos a dos. 505 comentarios
                    públicos, un workflow de n8n y una pregunta —
                    <span className="text-white/85">¿a dónde se va el voto que
                    se quedó sin candidato?</span>
                  </p>

                  <div className="mt-6 grid gap-3 md:grid-cols-3">
                    {sentimentCards.map((card) => (
                      <div
                        className="flip-card min-h-[150px]"
                        tabIndex={0}
                        key={card.title}
                        aria-label={`${card.title}: ${card.front}. ${card.back}`}
                      >
                        <div className="flip-card-inner">
                          <div className="flip-card-face flip-card-front">
                            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-magenta/80">
                              {card.title}
                            </div>
                            <div className="heading-display mt-3 text-xl text-white">
                              {card.front}
                            </div>
                          </div>
                          <div className="flip-card-face flip-card-back">
                            <p className="text-sm leading-relaxed text-white/76">
                              {card.back}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <a
                      href={`${baseUrl}casos/transferencia-electoral/`}
                      className="case-cta inline-flex items-center gap-3 border-2 border-ink-950 bg-neon-magenta px-5 py-3 font-mono text-sm font-bold uppercase tracking-[0.18em] text-ink-950 shadow-[5px_5px_0_0_#22102b] outline-none transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#22102b] focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5"
                    >
                      Ver el caso completo
                      <span className="case-cta__arrow" aria-hidden="true">→</span>
                    </a>
                    <a
                      href="https://github.com/FilipaoVfx/AnalisissentimientoYT"
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs uppercase tracking-[0.18em] text-white/55 underline-offset-4 transition hover:text-white hover:underline"
                    >
                      Repositorio ↗
                    </a>
                    <span className="w-full font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
                      {electoral.totals.captured} comentarios · 3 hallazgos · workflow de n8n
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>


      </div>
    </section>
  );
}
