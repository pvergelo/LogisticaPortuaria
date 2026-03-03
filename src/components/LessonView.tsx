import { Card, CardBody, CardHeader } from "./ui/Card";
import { Badge } from "./ui/Badge";
import type { Lesson, Module } from "../data/course";
import { LessonInfografiaPanel } from "./EnfoqueModal";

function SectionTitle({ icon, title, subtitle }: { icon?: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-3">
      <div className="flex items-center gap-2 text-sm font-bold text-white/90">
        {icon && <span>{icon}</span>}
        <span>{title}</span>
      </div>
      {subtitle && <div className="mt-1 text-xs text-white/50 leading-relaxed">{subtitle}</div>}
    </div>
  );
}

function Bullets({ items, color = "bg-sky-400/60" }: { items: string[]; color?: string }) {
  return (
    <ul className="space-y-2.5 text-sm text-white/75">
      {items.map((t, idx) => (
        <li key={idx} className="flex gap-3">
          <span className={`mt-1.5 h-1.5 w-1.5 flex-none rounded-full ${color}`} />
          <span className="leading-relaxed">{t}</span>
        </li>
      ))}
    </ul>
  );
}

function YouTubeEmbed({ youtubeId, title, description }: { youtubeId: string; title: string; description?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="px-4 py-3">
        <div className="text-sm font-bold text-white/85">{title}</div>
        {description && <div className="mt-1 text-xs leading-relaxed text-white/50">{description}</div>}
        <a
          href={`https://www.youtube.com/watch?v=${youtubeId}`}
          target="_blank" rel="noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300 transition-colors"
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.2 5 12 5 12 5s-4.2 0-7 .1c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.8.8 1.8.8 2.3.9C6.8 19 12 19 12 19s4.2 0 7-.2c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2S22 14.4 22 12.8v-1.5C22 9.6 21.8 8 21.8 8zM9.8 14.5V9.4l5.4 2.6-5.4 2.5z" />
          </svg>
          Ver en YouTube
        </a>
      </div>
    </div>
  );
}

/* Rich text block con highlight */
function RichBlock({ text, highlight }: { text: string; highlight?: boolean }) {
  return (
    <div className={`rounded-2xl border p-4 text-sm leading-relaxed text-white/75 ${
      highlight
        ? "border-sky-500/20 bg-sky-500/5"
        : "border-white/10 bg-black/20"
    }`}>
      {text}
    </div>
  );
}

export function LessonView({ module, lesson }: { module: Module; lesson: Lesson }) {
  return (
    <div className="space-y-6">
      {/* ── Header de la lección ── */}
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/8 to-white/3 backdrop-blur-xl">
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="soft">{module.dayLabel}</Badge>
            <Badge variant="outline">{module.schedule}</Badge>
            <Badge variant="soft">👨‍🏫 {module.instructor}</Badge>
          </div>
          <h2 className="mt-4 text-balance text-2xl font-black tracking-tight text-white md:text-3xl">
            {lesson.title}
          </h2>
          <p className="mt-3 max-w-3xl text-pretty text-sm leading-relaxed text-white/65">
            {lesson.summary}
          </p>
          {/* Quick stats */}
          <div className="mt-5 flex flex-wrap gap-3">
            <div className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-center">
              <div className="text-lg font-black text-sky-400">{lesson.outcomes.length}</div>
              <div className="text-[10px] text-white/45">Objetivos</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-center">
              <div className="text-lg font-black text-indigo-400">{lesson.keyConcepts.length}</div>
              <div className="text-[10px] text-white/45">Conceptos</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-center">
              <div className="text-lg font-black text-emerald-400">{lesson.videos.length}</div>
              <div className="text-[10px] text-white/45">Videos</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-center">
              <div className="text-lg font-black text-violet-400">{lesson.glossary.length}</div>
              <div className="text-[10px] text-white/45">Términos</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-center">
              <div className="text-lg font-black text-amber-400">{lesson.activities.length}</div>
              <div className="text-[10px] text-white/45">Actividades</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_400px]">
        {/* ── COLUMNA IZQUIERDA ── */}
        <div className="space-y-6">

          {/* Resultados de aprendizaje */}
          <Card>
            <CardHeader>
              <SectionTitle
                icon="🎯"
                title="Resultados de Aprendizaje"
                subtitle="Al finalizar este tema, el estudiante podrá demostrar comprensión conceptual y criterio operativo."
              />
            </CardHeader>
            <CardBody>
              <div className="space-y-2.5">
                {lesson.outcomes.map((o, i) => (
                  <div key={i} className="flex gap-3 rounded-xl border border-white/10 bg-black/20 p-3.5">
                    <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gradient-to-br from-sky-500/30 to-indigo-500/30 text-xs font-black text-white/80">{i+1}</div>
                    <p className="text-sm leading-relaxed text-white/75">{o}</p>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Conceptos clave */}
          <Card>
            <CardHeader>
              <SectionTitle
                icon="💡"
                title="Conceptos Clave"
                subtitle="Vocabulario y principios que deben quedar anclados para seguir avanzando en el curso."
              />
            </CardHeader>
            <CardBody>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {lesson.keyConcepts.map((c, idx) => (
                  <div key={idx} className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4">
                    <div className="text-xs font-bold text-indigo-400 mb-1">Concepto {idx + 1}</div>
                    <div className="text-sm text-white/75 leading-relaxed">{c}</div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Resumen ampliado */}
          <Card>
            <CardHeader>
              <SectionTitle
                icon="📖"
                title="Contenido de Estudio"
                subtitle="Texto de apoyo para profundizar en el tema antes, durante y después de la clase."
              />
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                <RichBlock
                  highlight
                  text={`Este tema forma parte del módulo "${module.theme}". ${lesson.summary}`}
                />
                <RichBlock
                  text={`Para comprender este tema es fundamental relacionar cada concepto con su impacto operativo real. La logística portuaria no es una disciplina teórica: cada decisión equivocada —en documentación, asignación de recursos, segregación de carga o coordinación con autoridades— genera costos directos medibles en tiempo y dinero.`}
                />
                <RichBlock
                  text={`Los conceptos clave de esta lección deben integrarse con los demás módulos del curso. La cadena logística portuaria es sistémica: una falla en el pre-arribo se propaga en el atraque, en el patio y en el proceso aduanero. El estudiante debe desarrollar pensamiento sistémico y capacidad de anticipación.`}
                />
                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
                  <div className="text-xs font-bold text-amber-400 mb-2">📌 Tip de estudio</div>
                  <div className="text-sm text-white/70 leading-relaxed">
                    Después de revisar este material, busca un ejemplo real de un puerto colombiano (Cartagena, Buenaventura, Barranquilla, Santa Marta o Tumaco) y relaciona los conceptos aprendidos con las operaciones reales que allí ocurren.
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Actividades */}
          <Card>
            <CardHeader>
              <SectionTitle
                icon="✏️"
                title="Actividades Sugeridas"
                subtitle="Propuestas para clase o tarea que conectan teoría con operación, decisiones y documentación."
              />
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                {lesson.activities.map((a, i) => (
                  <div key={i} className="flex gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                    <span className="text-lg flex-none">🔬</span>
                    <p className="text-sm leading-relaxed text-white/75">{a}</p>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Glosario */}
          <Card>
            <CardHeader>
              <SectionTitle
                icon="📚"
                title="Glosario Técnico"
                subtitle="Definiciones precisas para hablar el mismo idioma operacional desde el primer día."
              />
            </CardHeader>
            <CardBody>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {lesson.glossary.map((g) => (
                  <div key={g.term} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-sm font-black text-white/90">{g.term}</div>
                    <div className="mt-1.5 h-px bg-white/10" />
                    <div className="mt-2 text-sm leading-relaxed text-white/60">{g.def}</div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Recomendaciones del docente */}
          <Card>
            <CardHeader>
              <SectionTitle
                icon="👨‍🏫"
                title="Recomendaciones del Docente"
                subtitle="Enfoque didáctico para aprovechar al máximo la sesión y evitar errores típicos."
              />
            </CardHeader>
            <CardBody>
              <Bullets items={lesson.instructorTips} color="bg-violet-400/60" />
            </CardBody>
          </Card>
        </div>

        {/* ── COLUMNA DERECHA ── */}
        <div className="space-y-6">

          {/* Infografía específica del tema */}
          <LessonInfografiaPanel lessonId={lesson.id} />

          {/* Videos embebidos */}
          <div className="space-y-4">
            <div className="px-1">
              <div className="flex items-center gap-2 text-sm font-bold text-white/90">
                <span>🎬</span>
                <span>Videos de Apoyo</span>
              </div>
              <div className="mt-1 text-xs text-white/45">
                Reproducibles directamente aquí. También puedes abrirlos en YouTube.
              </div>
            </div>
            {lesson.videos.map((v) => (
              <YouTubeEmbed
                key={v.youtubeId}
                youtubeId={v.youtubeId}
                title={v.title}
                description={v.description}
              />
            ))}
          </div>

          {/* Recursos y enlaces */}
          <Card>
            <CardHeader>
              <SectionTitle icon="🔗" title="Lecturas y Recursos" subtitle="Fuentes oficiales, normativas y referencias de consulta recomendadas." />
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                {lesson.resources.map((r) => {
                  const tagColors: Record<string, string> = {
                    "Norma oficial":         "bg-sky-500/15 text-sky-300 border-sky-500/25",
                    "Entidad oficial":       "bg-indigo-500/15 text-indigo-300 border-indigo-500/25",
                    "Norma internacional":   "bg-violet-500/15 text-violet-300 border-violet-500/25",
                    "Organismo internacional":"bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
                    "Referencia técnica":    "bg-amber-500/15 text-amber-300 border-amber-500/25",
                    "Referencia visual":     "bg-pink-500/15 text-pink-300 border-pink-500/25",
                    "Referencia operacional":"bg-orange-500/15 text-orange-300 border-orange-500/25",
                    "Herramienta de gestión":"bg-teal-500/15 text-teal-300 border-teal-500/25",
                    "Referencia documental": "bg-cyan-500/15 text-cyan-300 border-cyan-500/25",
                  };
                  let domain = "";
                  try { domain = new URL(r.url).hostname.replace("www.", ""); } catch {}
                  const tagClass = r.tag ? (tagColors[r.tag] ?? "bg-white/10 text-white/50 border-white/10") : "";
                  return (
                    <a
                      key={r.url}
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/20 p-4 hover:bg-white/5 hover:border-white/20 transition-all"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2 flex-wrap">
                          {r.tag && (
                            <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${tagClass}`}>
                              {r.tag}
                            </span>
                          )}
                          {domain && (
                            <span className="text-[10px] text-white/30 font-mono">{domain}</span>
                          )}
                        </div>
                        <svg className="h-4 w-4 flex-none text-white/25 group-hover:text-sky-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </div>
                      <div className="text-sm font-bold text-white/85 group-hover:text-white transition-colors leading-snug">
                        {r.title}
                      </div>
                      {r.description && (
                        <div className="text-xs leading-relaxed text-white/50">{r.description}</div>
                      )}
                      <div className="flex items-center gap-1 text-[10px] text-sky-400/60 group-hover:text-sky-400 transition-colors font-medium">
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 015.656 0l4-4a4 4 0 01-5.656-5.656l-1.1 1.1" />
                        </svg>
                        Abrir recurso →
                      </div>
                    </a>
                  );
                })}
              </div>
            </CardBody>
          </Card>

          {/* Card de checklist rápido */}
          <Card>
            <CardHeader>
              <SectionTitle icon="✅" title="Checklist de Preparación" subtitle="Antes de clase, verifica que puedes responder estas preguntas." />
            </CardHeader>
            <CardBody>
              <div className="space-y-2">
                {[
                  `¿Puedo explicar con mis palabras qué es "${lesson.title.split(":")[0]}"?`,
                  "¿Identifiqué al menos 3 términos del glosario que no conocía antes?",
                  "¿Pude relacionar este tema con un riesgo operativo concreto?",
                  "¿Vi al menos un video de apoyo y anoté el proceso completo?",
                  "¿Relacioné este tema con los módulos anteriores del curso?",
                ].map((q, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/20 p-3">
                    <div className="mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded border border-white/20 bg-white/5 text-[10px] text-white/40">{i+1}</div>
                    <p className="text-xs leading-relaxed text-white/60">{q}</p>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
