const principles = [
  {
    title: "Perder el miedo",
    text: "La primera barrera no es técnica. Es emocional. Este bootcamp existe para romper esa fricción inicial y convertir la confusión en claridad.",
  },
  {
    title: "Uso práctico",
    text: "No enseñamos IA como moda ni como espectáculo. La enseñamos como herramienta real para estudiar, trabajar, pensar mejor y avanzar.",
  },
  {
    title: "Preparación real",
    text: "Fundamentos de IA no es el final del camino. Es la base sobre la que después se puede construir algo más serio como AgentCamp.",
  },
];

const sessions = [
  {
    number: "01",
    title: "Perderle el miedo a la IA",
    text: "Entender qué es la IA, qué no es y por qué ya importa en la vida real.",
  },
  {
    number: "02",
    title: "Aplicaciones en vida, estudio y trabajo",
    text: "Aterrizar usos concretos para distintos perfiles y contextos.",
  },
  {
    number: "03",
    title: "Cómo hablar con la IA",
    text: "Aprender prompting básico para obtener resultados más claros y útiles.",
  },
  {
    number: "04",
    title: "Evaluar respuestas y elegir herramientas",
    text: "Desarrollar criterio frente a errores, alucinaciones y decisiones de uso.",
  },
  {
    number: "05",
    title: "Resolver tareas reales con intención",
    text: "Pasar de experimentar a integrar IA en flujos simples de trabajo y estudio.",
  },
  {
    number: "06",
    title: "El siguiente paso: la era de los agentes",
    text: "Entender por qué AgentCamp es la continuación natural para quien quiera construir más allá del uso básico.",
  },
];

const audience = [
  "Estudiantes que quieren aprender a usar IA sin sentirse perdidos.",
  "Profesionistas que buscan trabajar mejor, más rápido y con más claridad.",
  "Emprendedores que quieren aplicar IA con intención en ideas, procesos y comunicación.",
  "Dueños de negocio que entienden que la IA importa, pero todavía no saben por dónde empezar.",
];

const outcomes = [
  "Entender qué es la IA y qué no es.",
  "Usar herramientas de IA en tareas reales.",
  "Escribir mejores prompts sin volverse técnico.",
  "Evaluar respuestas con más criterio.",
  "Perder el miedo a experimentar y aprender.",
  "Visualizar el siguiente paso hacia AgentCamp.",
];

const faq = [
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
    a: "Sí. De hecho, está pensado para personas que ya lo probaron pero quieren usar IA con más claridad, estructura y criterio.",
  },
  {
    q: "¿Fundamentos de IA es lo mismo que AgentCamp?",
    a: "No. Fundamentos de IA te prepara para entender y usar IA. AgentCamp es el siguiente paso para quienes quieran construir con ella.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-8 md:px-10 lg:px-16">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-brand-dark">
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
        </div>
      </section>

      <section className="border-b border-border bg-[linear-gradient(180deg,#fff1dc_0%,#fff7ea_45%,#fff7ea_100%)]">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-16 md:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-16 lg:py-24">
          <div className="space-y-8">
            <div className="inline-flex rounded-full border border-brand/20 bg-white/70 px-4 py-2 text-sm font-medium text-brand-dark backdrop-blur">
              Gratis · 27 de abril · Cupo limitado a 80 personas
            </div>

            <div className="space-y-6">
              <h1 className="max-w-5xl text-5xl font-semibold leading-none tracking-tight md:text-6xl lg:text-7xl">
                Pierde el miedo a la IA y aprende a usarla con criterio en tu vida real.
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-muted md:text-xl">
                Un bootcamp gratuito de Frutero para personas que ya escucharon de la inteligencia artificial,
                pero todavía no la convierten en una herramienta útil para estudiar, trabajar, decidir mejor y avanzar.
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
                href="#estructura"
                className="inline-flex items-center justify-center rounded-full border border-foreground/10 bg-card px-6 py-4 text-base font-semibold text-foreground transition hover:border-brand/40"
              >
                Ver estructura
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[2.25rem] border border-[#f0dcc0] bg-card p-8 shadow-[0_30px_80px_rgba(77,43,18,0.08)]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent">
                Transformación prometida
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight">
                De curioso pero confundido a usuario de IA con confianza, criterio y propósito.
              </h2>
            </div>
            <div className="mt-8 grid gap-3">
              {[
                "Entender qué es la IA y qué no es",
                "Usarla con más claridad en tareas reales",
                "Evaluar resultados con criterio",
                "Prepararte para el siguiente nivel",
              ].map((item) => (
                <div key={item} className="rounded-2xl bg-background px-4 py-4 text-sm text-foreground">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-brand-dark">La idea central</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
                La IA no es solo una tecnología nueva. Es una herramienta práctica que cualquier persona puede aprender a usar.
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {principles.map((item) => (
                <div key={item.title} className="rounded-3xl border border-border bg-background p-6">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border" id="problema">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-brand-dark">El problema</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
              Mucha gente ya probó la IA. Pero todavía no sabe usarla con intención.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">
              La mayoría llega con una mezcla rara de curiosidad, hype, duda y miedo. Han visto herramientas,
              quizás ya usaron ChatGPT, pero todavía no saben cómo integrarlo a su realidad, cómo evaluar resultados
              o cómo dejar de sentirse atrasados frente a una tecnología que avanza rápido.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              "Han probado IA, pero todavía sienten miedo o confusión.",
              "No saben qué herramienta elegir ni qué esperar de cada una.",
              "La usan de forma superficial, sin llevarla a tareas reales.",
              "Quieren avanzar, pero aún no tienen una base sólida para algo más serio.",
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-border bg-card p-6 text-muted">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card" id="para-quien">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-brand-dark">Para quién es</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
                Para personas con curiosidad real que quieren empezar bien.
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted">
                Diseñado para personas con conocimientos digitales básicos o intermedios que quieren dejar de improvisar
                y empezar a usar la IA con más claridad, estructura y confianza.
              </p>
            </div>
            <div className="grid gap-4">
              {audience.map((item) => (
                <div key={item} className="rounded-3xl border border-border bg-background p-6 text-base leading-7 text-foreground">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border" id="estructura">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-brand-dark">Qué incluye</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
                Una experiencia clara, útil y bien aterrizada.
              </h2>
              <div className="mt-8 space-y-4 text-muted">
                <p>2 semanas de bootcamp</p>
                <p>6 sesiones en vivo</p>
                <p>Lunes, miércoles y viernes</p>
                <p>Duración máxima de 1 hora 30 minutos</p>
                <p>Grabaciones, comunidad, tareas ligeras y certificado</p>
              </div>
            </div>
            <div className="grid gap-4">
              {sessions.map((item) => (
                <div key={item.number} className="rounded-3xl border border-border bg-card p-6 md:p-7">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
                    <div className="font-mono text-sm uppercase tracking-[0.25em] text-brand-dark">
                      {item.number}
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold leading-tight">{item.title}</h3>
                      <p className="mt-3 max-w-2xl leading-7 text-muted">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card" id="resultado">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-brand-dark">Resultado al terminar</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
              Al terminar, la IA deja de sentirse lejana. Empieza a sentirse útil.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((item) => (
              <div key={item} className="rounded-3xl border border-border bg-background p-6 text-muted">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-[linear-gradient(180deg,#fff1dc_0%,#ffe8c6_100%)]" id="agentcamp">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-brand-dark">Continuidad natural</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
              Hoy aprendes a usar IA. Mañana puedes aprender a construir con ella.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#6c4d37]">
              Fundamentos de IA no compite con AgentCamp. Lo prepara. Aquí construimos alfabetización,
              criterio y confianza. AgentCamp toma esa base y la lleva hacia construcción, implementación y despliegue.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card" id="faq">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-brand-dark">Preguntas frecuentes</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
              Lo que necesitas saber antes de entrar.
            </h2>
          </div>
          <div className="mt-10 grid gap-4">
            {faq.map((item) => (
              <div key={item.q} className="rounded-3xl border border-border bg-background p-6 md:p-7">
                <h3 className="text-xl font-semibold">{item.q}</h3>
                <p className="mt-3 max-w-3xl leading-7 text-muted">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="registro">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16 lg:py-24">
          <div className="rounded-[2.5rem] bg-foreground px-8 py-10 text-background md:px-12 md:py-14 lg:px-14">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-brand-soft">Registro</p>
            <h2 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl">
              Regístrate y da tu primer paso serio para entender y usar la IA con confianza.
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-8 text-white/75 md:text-lg">
              Inicio el 27 de abril. Cupo limitado a 80 personas. Si quieres perderle el miedo a la IA,
              usarla con más intención y prepararte para el siguiente nivel, este bootcamp es tu punto de partida.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-4 text-base font-semibold text-white transition hover:bg-brand-dark"
              >
                Regístrate ahora
              </a>
              <a
                href="https://github.com/fruteroclub/fundamentos-ia/tree/main/doc"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-4 text-base font-semibold text-white transition hover:bg-white/5"
              >
                Ver documentación
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
