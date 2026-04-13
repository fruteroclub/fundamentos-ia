const pillars = [
  {
    title: 'Alfabetización',
    text: 'Entender qué es la IA, qué no es y por qué ya importa para estudiar, trabajar y tomar mejores decisiones.',
  },
  {
    title: 'Criterio',
    text: 'Aprender a evaluar respuestas, distinguir hype de utilidad y elegir herramientas con más claridad.',
  },
  {
    title: 'Confianza',
    text: 'Perder el miedo a experimentar y empezar a usar IA de forma práctica en tareas reales.',
  },
]

const sessions = [
  {
    number: '01',
    title: 'Perderle el miedo a la IA',
    text: 'Entender qué es la IA, qué no es y por qué ya importa en la vida real.',
  },
  {
    number: '02',
    title: 'Aplicaciones en vida, estudio y trabajo',
    text: 'Aterrizar usos concretos para distintos perfiles y contextos.',
  },
  {
    number: '03',
    title: 'Cómo hablar con la IA',
    text: 'Aprender prompting básico para obtener resultados más claros y útiles.',
  },
  {
    number: '04',
    title: 'Evaluar respuestas y elegir herramientas',
    text: 'Desarrollar criterio frente a errores, alucinaciones y decisiones de uso.',
  },
  {
    number: '05',
    title: 'Resolver tareas reales con intención',
    text: 'Pasar de experimentar a integrar IA en flujos simples de trabajo y estudio.',
  },
  {
    number: '06',
    title: 'El siguiente paso: la era de los agentes',
    text: 'Entender por qué AgentCamp es la continuación natural para quien quiera construir más allá del uso básico.',
  },
]

const audience = [
  'Estudiantes',
  'Profesionistas',
  'Emprendedores',
  'Dueños de negocio',
]

const outcomes = [
  'Entender qué es la IA y qué no es',
  'Usar herramientas de IA para tareas reales',
  'Escribir mejores prompts sin complicarte',
  'Evaluar respuestas y comparar herramientas',
  'Perder el miedo a experimentar y aprender',
  'Prepararte para el siguiente nivel hacia AgentCamp',
]

const faq = [
  {
    q: '¿Tiene costo?',
    a: 'No. Fundamentos de IA será un bootcamp gratuito.',
  },
  {
    q: '¿Necesito saber programar?',
    a: 'No. Está diseñado para personas con conocimientos digitales básicos o intermedios.',
  },
  {
    q: '¿Si ya he usado ChatGPT, igual me sirve?',
    a: 'Sí. Está pensado precisamente para personas que ya lo probaron, pero quieren usar IA con más claridad, estructura y criterio.',
  },
  {
    q: '¿Fundamentos de IA es lo mismo que AgentCamp?',
    a: 'No. Fundamentos de IA te prepara para entender y usar IA. AgentCamp es el siguiente paso para quienes quieran construir con ella.',
  },
]

export default function Home() {
  return (
    <main className="page">
      <section className="w-full border-b border-border">
        <div className="page-content py-6">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="eyebrow">Frutero Club</p>
              <p className="mt-2 text-sm text-muted-foreground md:text-sm">VibeCoding Bootcamp · Fundamentos de IA</p>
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

      <section className="w-full bg-[linear-gradient(180deg,#fff1dc_0%,#fff7ea_48%,#fff7ea_100%)]">
        <div className="page-content py-16 md:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <div className="inline-flex rounded-full border border-primary/20 bg-white/80 px-4 py-2 text-sm font-medium text-primary backdrop-blur">
                Gratis · Inicio 27 de abril · Cupo limitado a 80 personas
              </div>
              <h1 className="mt-8 max-w-5xl">
                Pierde el miedo a la IA y aprende a usarla con criterio en tu vida real.
              </h1>
              <p className="mt-6 max-w-3xl text-muted-foreground">
                Un bootcamp gratuito de Frutero para personas que ya escucharon de la inteligencia artificial,
                pero todavía no la convierten en una herramienta útil para estudiar, trabajar, pensar mejor y avanzar.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#registro"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  Regístrate ahora
                </a>
                <a
                  href="#temario"
                  className="inline-flex items-center justify-center rounded-full border border-border bg-card px-6 py-4 text-base font-semibold text-foreground transition hover:border-primary/40"
                >
                  Ver temario
                </a>
              </div>
            </div>

            <div className="glass-card p-8 md:p-10">
              <p className="eyebrow">Transformación</p>
              <h2 className="mt-4 text-3xl md:text-4xl">
                De curioso pero confundido a usuario de IA con criterio y confianza.
              </h2>
              <div className="mt-8 grid gap-3">
                {outcomes.slice(0, 4).map((item) => (
                  <div key={item} className="rounded-2xl bg-background px-4 py-4 text-sm text-foreground md:text-base">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block w-full bg-card">
        <div className="page-content">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="eyebrow">La idea central</p>
              <h2 className="mt-4 max-w-3xl">
                La IA no es solo una tecnología nueva. Es una herramienta práctica que cualquier persona puede aprender a usar.
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {pillars.map((item) => (
                <div key={item.title} className="glass-card p-6">
                  <h3>{item.title}</h3>
                  <p className="mt-4 text-sm text-muted-foreground md:text-base">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block w-full" id="problema">
        <div className="page-content">
          <div className="max-w-4xl">
            <p className="eyebrow">El problema</p>
            <h2 className="mt-4">Mucha gente ya probó la IA, pero todavía no sabe usarla con intención.</h2>
            <p className="mt-6 max-w-3xl text-muted-foreground">
              Han escuchado del tema, han visto herramientas, quizá ya usaron ChatGPT, pero siguen en una zona gris:
              curiosidad, hype, confusión, miedo y poca claridad sobre cómo convertir todo eso en utilidad real.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              'La han probado, pero todavía sienten miedo o confusión.',
              'No saben qué herramienta elegir ni qué esperar de cada una.',
              'La usan de forma superficial, sin llevarla a tareas reales.',
              'Quieren avanzar, pero aún no tienen una base sólida para algo más serio.',
            ].map((item) => (
              <div key={item} className="glass-card p-6 text-muted-foreground">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block w-full bg-card" id="para-quien">
        <div className="page-content">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="eyebrow">Para quién es</p>
              <h2 className="mt-4">Para personas con curiosidad real que quieren empezar bien.</h2>
              <p className="mt-6 text-muted-foreground">
                Diseñado para personas con conocimientos digitales básicos o intermedios que quieren dejar de improvisar
                y empezar a usar la IA con más claridad, estructura y confianza.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {audience.map((item) => (
                <div key={item} className="glass-card p-6">
                  <h3 className="text-2xl">{item}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block w-full" id="temario">
        <div className="page-content">
          <div className="max-w-4xl">
            <p className="eyebrow">Temario resumido</p>
            <h2 className="mt-4">Seis sesiones para pasar del miedo al uso práctico.</h2>
          </div>
          <div className="mt-10 grid gap-4">
            {sessions.map((item) => (
              <div key={item.number} className="glass-card p-6 md:p-8">
                <div className="grid gap-5 md:grid-cols-[72px_1fr] md:items-start">
                  <div className="font-mono text-sm uppercase tracking-[0.32em] text-primary">{item.number}</div>
                  <div>
                    <h3>{item.title}</h3>
                    <p className="mt-3 text-muted-foreground">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block w-full bg-card" id="resultado">
        <div className="page-content">
          <div className="max-w-4xl">
            <p className="eyebrow">Resultado al terminar</p>
            <h2 className="mt-4">Al terminar, la IA deja de sentirse lejana. Empieza a sentirse útil.</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((item) => (
              <div key={item} className="glass-card p-6 text-muted-foreground">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block w-full bg-[linear-gradient(180deg,#fff1dc_0%,#ffe8c6_100%)]" id="agentcamp">
        <div className="page-content">
          <div className="max-w-5xl">
            <p className="eyebrow">Continuidad natural</p>
            <h2 className="mt-4">Hoy aprendes a usar IA. Mañana puedes aprender a construir con ella.</h2>
            <p className="mt-6 max-w-3xl text-[#6c4d37]">
              Fundamentos de IA construye alfabetización, criterio y confianza. AgentCamp toma esa base y la lleva hacia construcción,
              implementación y despliegue. No compiten entre sí. Se continúan.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block w-full bg-card" id="faq">
        <div className="page-content">
          <div className="max-w-4xl">
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2 className="mt-4">Lo que necesitas saber antes de entrar.</h2>
          </div>
          <div className="mt-10 grid gap-4">
            {faq.map((item) => (
              <div key={item.q} className="glass-card p-6 md:p-8">
                <h3 className="text-2xl">{item.q}</h3>
                <p className="mt-3 max-w-3xl text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full" id="registro">
        <div className="page-content py-16 md:py-20 lg:py-24">
          <div className="rounded-[2.5rem] bg-foreground px-8 py-10 text-background md:px-12 md:py-14 lg:px-14">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-primary">Registro</p>
            <h2 className="mt-4 max-w-4xl text-background">
              Regístrate y da tu primer paso serio para entender y usar la IA con confianza.
            </h2>
            <p className="mt-6 max-w-3xl text-white/75">
              Inicio el 27 de abril. Cupo limitado a 80 personas. Si quieres perderle el miedo a la IA,
              usarla con más intención y prepararte para el siguiente nivel, este bootcamp es tu punto de partida.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground transition hover:opacity-90"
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
  )
}
