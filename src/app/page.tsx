const sessions = [
  "Introducción a la IA, perderle el miedo y entender su impacto",
  "Aplicaciones prácticas de la IA en la vida diaria, estudio y trabajo",
  "Cómo hablar con la IA, prompts básicos para obtener mejores resultados",
  "Cómo evaluar respuestas, detectar errores y elegir la herramienta adecuada",
  "Resolver tareas reales con IA, de la experimentación al uso con intención",
  "Del uso de IA a la era de los agentes, el siguiente paso natural",
];

const learnings = [
  "Entender qué es la IA y qué no es",
  "Usar IA con más confianza en tareas reales",
  "Escribir mejores prompts sin complicarte",
  "Evaluar respuestas y elegir mejor herramientas",
  "Aplicar IA en estudio, trabajo o negocio",
  "Prepararte para el siguiente nivel hacia AgentCamp",
];

const audience = [
  "Estudiantes",
  "Profesionistas",
  "Emprendedores",
  "Dueños de negocio",
];

const faqs = [
  {
    q: "¿Tiene costo?",
    a: "No. Fundamentos de IA será un bootcamp gratuito.",
  },
  {
    q: "¿Necesito saber programar?",
    a: "No. Está diseñado para personas con conocimientos digitales básicos o intermedios.",
  },
  {
    q: "¿Si ya he usado ChatGPT, igual me sirve?",
    a: "Sí. De hecho, está pensado para personas que ya lo probaron pero quieren usar IA con más criterio y confianza.",
  },
  {
    q: "¿Fundamentos de IA es lo mismo que AgentCamp?",
    a: "No. Fundamentos de IA te prepara para entender y usar IA. AgentCamp es el siguiente paso para quienes quieran construir con ella.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="border-b border-border bg-[radial-gradient(circle_at_top,_#ffe7c7_0%,_#fff7ea_45%,_#fff7ea_100%)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 py-16 md:px-10 lg:px-16 lg:py-24">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-dark">
                Frutero Club
              </p>
              <p className="mt-2 text-sm text-muted">VibeCoding Bootcamp · Fundamentos de IA</p>
            </div>
            <a
              href="#registro"
              className="hidden rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition hover:opacity-90 md:inline-flex"
            >
              Regístrate ahora
            </a>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex rounded-full border border-brand/25 bg-brand-soft px-4 py-2 text-sm font-medium text-brand-dark">
                Gratis · Inicio 27 de abril · Cupo limitado a 80 personas
              </div>

              <div className="space-y-6">
                <h1 className="max-w-4xl text-5xl leading-none font-semibold tracking-tight md:text-6xl lg:text-7xl">
                  Pierde el miedo a la IA y aprende a usarla en tu vida real.
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-muted md:text-xl">
                  Un bootcamp gratuito de 2 semanas para estudiantes, profesionistas,
                  emprendedores y dueños de negocio que quieren entender la inteligencia
                  artificial, usarla con confianza y prepararse para el siguiente nivel.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#registro"
                  className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-4 text-base font-semibold text-white transition hover:bg-brand-dark"
                >
                  Regístrate ahora
                </a>
                <a
                  href="#temario"
                  className="inline-flex items-center justify-center rounded-full border border-foreground/10 bg-card px-6 py-4 text-base font-semibold text-foreground transition hover:border-brand/40"
                >
                  Ver temario
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-border bg-card p-8 shadow-[0_20px_60px_rgba(76,42,17,0.08)]">
              <div className="space-y-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
                    Transformación
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold leading-tight">
                    De curioso pero confundido a usuario de IA con criterio y confianza.
                  </h2>
                </div>
                <div className="grid gap-3">
                  {learnings.slice(0, 4).map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-border bg-background px-4 py-4 text-sm text-foreground"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card" id="problema">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-dark">El problema</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
                La mayoría ya escuchó de la IA. Pocos realmente saben usarla con confianza.
              </h2>
            </div>
            <div className="lg:col-span-2 grid gap-4 md:grid-cols-2">
              {[
                "La han probado, pero todavía sienten miedo o confusión.",
                "No saben qué herramienta elegir ni cómo evaluar respuestas.",
                "La usan de forma superficial, sin integrarla a tareas reales.",
                "Quieren avanzar, pero aún no tienen la base para ir al siguiente nivel.",
              ].map((item) => (
                <div key={item} className="rounded-3xl border border-border bg-background p-6 text-muted">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border" id="aprenderas">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-dark">Qué aprenderás</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Lo suficiente para dejar de improvisar y empezar a usar IA con intención.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {learnings.map((item) => (
              <div key={item} className="rounded-3xl border border-border bg-card p-6 text-muted">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card" id="para-quien">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-dark">Para quién es</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Para personas con curiosidad real que quieren empezar bien.
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted">
              Diseñado para quienes ya tuvieron algún contacto con herramientas como ChatGPT,
              pero todavía no las aprovechan con claridad, estructura y criterio.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {audience.map((item) => (
              <div key={item} className="rounded-3xl border border-border bg-background p-6 text-center text-lg font-semibold">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border" id="incluye">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-dark">Qué incluye</p>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
                Una experiencia simple, útil y accionable.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "2 semanas de bootcamp",
                "6 sesiones en vivo",
                "Lunes, miércoles y viernes",
                "Duración máxima de 1 hora 30 minutos",
                "Clase + taller en tiempo real",
                "Grabaciones y comunidad",
                "Tareas ligeras en algunas sesiones",
                "Certificado y constancia",
              ].map((item) => (
                <div key={item} className="rounded-3xl border border-border bg-card p-5 text-muted">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card" id="temario">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-dark">Temario resumido</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Seis sesiones para pasar del miedo al uso práctico.
            </h2>
          </div>
          <div className="mt-10 grid gap-4">
            {sessions.map((session, index) => (
              <div
                key={session}
                className="flex flex-col gap-3 rounded-3xl border border-border bg-background p-6 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  <p className="max-w-3xl text-lg font-medium leading-7">{session}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border" id="resultado">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-dark">Resultado al terminar</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Al terminar, ya no verás la IA como algo lejano. La verás como una herramienta útil.
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
              La meta es que salgas de este bootcamp sabiendo qué es la IA, cómo usarla mejor,
              cómo evaluar resultados y cómo integrarla a tareas reales en tu vida diaria,
              trabajo o negocio.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-brand-soft" id="agentcamp">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-dark">Puente hacia AgentCamp</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Hoy aprendes a usar IA. Mañana puedes aprender a construir con ella.
            </h2>
            <p className="mt-4 text-lg leading-8 text-[#6b4b36]">
              Fundamentos de IA construye la base. AgentCamp es el siguiente paso para quienes quieran ir más allá,
              desarrollar sistemas más potentes y entrar a una etapa de construcción e implementación.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card" id="faq">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-dark">FAQ</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Preguntas frecuentes
            </h2>
          </div>
          <div className="mt-10 grid gap-4">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-3xl border border-border bg-background p-6">
                <h3 className="text-lg font-semibold">{item.q}</h3>
                <p className="mt-3 leading-7 text-muted">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="registro">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16 lg:py-24">
          <div className="rounded-[2rem] bg-foreground px-8 py-10 text-background md:px-12 md:py-14">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-soft">CTA final</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold md:text-4xl">
              Regístrate y da tu primer paso real para entender y usar la IA con confianza.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Inicio el 27 de abril. Cupo limitado a 80 personas. Si quieres perderle el miedo a la IA y empezar a usarla de forma práctica, este es tu momento.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-4 text-base font-semibold text-white transition hover:bg-brand-dark"
              >
                Regístrate ahora
              </a>
              <a
                href="https://www.frutero.club/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-4 text-base font-semibold text-white transition hover:bg-white/5"
              >
                Conocer Frutero Club
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
