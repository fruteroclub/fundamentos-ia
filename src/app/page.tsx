import Image from 'next/image'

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
    a: 'Sí. Está pensado para personas que ya lo probaron, pero quieren usar IA con más claridad, estructura y criterio.',
  },
  {
    q: '¿Fundamentos de IA es lo mismo que AgentCamp?',
    a: 'No. Fundamentos de IA te prepara para entender y usar IA. AgentCamp es el siguiente paso para quienes quieran construir con ella.',
  },
]

function SectionHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="max-w-4xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4">{title}</h2>
      {text ? <p className="mt-6 max-w-3xl text-muted-foreground">{text}</p> : null}
    </div>
  )
}

export default function Home() {
  return (
    <main className="page">
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#17120d]/92 text-white backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:px-10">
          <div className="hidden lg:block" />

          <div className="flex min-w-0 items-center gap-3 lg:justify-center">
            <Image
              src="https://res.cloudinary.com/ddejtxqjq/image/upload/v1776135940/frutero_logo_dym3md.png"
              alt="Frutero Club"
              width={38}
              height={38}
              className="h-9 w-9 rounded-md object-contain"
            />
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#f7b562] md:text-[11px]">
                Frutero Club
              </p>
              <p className="mt-1 truncate text-xs text-white/80 md:text-sm">
                VibeCoding Bootcamp · Fundamentos de IA
              </p>
            </div>
          </div>

          <nav className="hidden items-center justify-center gap-7 lg:flex">
            <a href="#problema" className="text-sm font-medium text-white/75 transition hover:text-white">
              Problema
            </a>
            <a href="#temario" className="text-sm font-medium text-white/75 transition hover:text-white">
              Temario
            </a>
            <a href="#resultado" className="text-sm font-medium text-white/75 transition hover:text-white">
              Resultado
            </a>
            <a href="#faq" className="text-sm font-medium text-white/75 transition hover:text-white">
              FAQ
            </a>
          </nav>

          <div className="flex justify-end">
            <a
              href="#registro"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#17120d] transition hover:bg-white/90 md:px-5 md:py-3"
            >
              Regístrate ahora
            </a>
          </div>
        </div>
      </header>

      <section className="w-full bg-[linear-gradient(180deg,#fff1dc_0%,#fff7ea_52%,#fff7ea_100%)]">
        <div className="page-content py-14 md:py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div className="max-w-5xl">
              <div className="inline-flex rounded-full border border-primary/15 bg-white/85 px-4 py-2 text-sm font-medium text-primary shadow-sm">
                Gratis · Inicio 27 de abril · Cupo limitado a 80 personas
              </div>

              <h1 className="mt-8 max-w-5xl">
                Pierde el miedo a la IA y aprende a usarla con criterio en tu vida real.
              </h1>

              <p className="mt-8 max-w-3xl text-muted-foreground">
                Un bootcamp gratuito de Frutero para personas que ya escucharon de la inteligencia artificial,
                pero todavía no la convierten en una herramienta útil para estudiar, trabajar, pensar mejor y avanzar.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#registro"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  Regístrate ahora
                </a>
                <p className="text-sm text-muted-foreground md:text-sm">
                  2 semanas · 6 sesiones en vivo · certificado al terminar
                </p>
              </div>
            </div>

            <div className="lg:pb-2">
              <div className="rounded-[2rem] border border-border bg-card p-8 shadow-[0_20px_70px_rgba(58,38,18,0.07)] md:p-10">
                <p className="eyebrow">Transformación</p>
                <h3 className="mt-4 text-[2rem] leading-[1.08] md:text-[2.4rem]">
                  De curioso pero confundido a usuario de IA con criterio y confianza.
                </h3>
                <div className="mt-8 space-y-4">
                  {outcomes.slice(0, 4).map((item) => (
                    <div key={item} className="border-t border-border pt-4 text-sm text-foreground md:text-base">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block w-full bg-card" id="problema">
        <div className="page-content">
          <SectionHeader
            eyebrow="El problema"
            title="Mucha gente ya probó la IA, pero todavía no sabe usarla con intención."
            text="Han escuchado del tema, han visto herramientas, quizá ya usaron ChatGPT, pero siguen en una zona gris: curiosidad, hype, confusión, miedo y poca claridad sobre cómo convertir todo eso en utilidad real."
          />

          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {[
              'La han probado, pero todavía sienten miedo o confusión.',
              'No saben qué herramienta elegir ni qué esperar de cada una.',
              'La usan de forma superficial, sin llevarla a tareas reales.',
              'Quieren avanzar, pero aún no tienen una base sólida para algo más serio.',
            ].map((item, index) => (
              <div key={item} className="border-t border-border pt-5">
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">0{index + 1}</p>
                <p className="mt-4 max-w-xl text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block w-full" id="temario">
        <div className="page-content">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <SectionHeader
                eyebrow="Estructura del programa"
                title="Seis sesiones para pasar del miedo al uso práctico."
                text="La progresión está diseñada para construir confianza paso a paso, sin abrumar y sin meter complejidad técnica antes de tiempo."
              />
            </div>
            <div className="grid gap-4">
              {sessions.map((item) => (
                <div key={item.number} className="rounded-[1.75rem] border border-border bg-card px-6 py-6 transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(67,43,19,0.08)] md:px-7 md:py-7">
                  <div className="grid gap-4 md:grid-cols-[64px_1fr] md:items-start md:gap-6">
                    <div className="font-mono text-sm uppercase tracking-[0.28em] text-primary">{item.number}</div>
                    <div>
                      <h3 className="text-[1.65rem] md:text-[1.9rem]">{item.title}</h3>
                      <p className="mt-3 text-muted-foreground">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block w-full bg-card" id="resultado">
        <div className="page-content">
          <SectionHeader
            eyebrow="Resultado al terminar"
            title="Al terminar, la IA deja de sentirse lejana. Empieza a sentirse útil."
            text="La meta es que salgas de este bootcamp sabiendo qué es la IA, cómo usarla mejor, cómo evaluar resultados y cómo integrarla a tareas reales en tu vida diaria, trabajo o negocio."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((item) => (
              <div key={item} className="rounded-[1.75rem] border border-border bg-background p-6 text-muted-foreground transition hover:border-primary/25">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block w-full bg-[linear-gradient(180deg,#fff1dc_0%,#ffe8c6_100%)]" id="agentcamp">
        <div className="page-content">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-4xl">
              <p className="eyebrow">Continuidad natural</p>
              <h2 className="mt-4">Hoy aprendes a usar IA. Mañana puedes aprender a construir con ella.</h2>
              <p className="mt-6 max-w-3xl text-[#6c4d37]">
                Fundamentos de IA construye alfabetización, criterio y confianza. AgentCamp toma esa base y la lleva hacia construcción,
                implementación y despliegue. No compiten entre sí. Se continúan.
              </p>
            </div>
            <div className="rounded-full border border-[#d8b88b] px-5 py-3 text-sm font-medium text-[#7a562e]">
              Fundamentos IA → AgentCamp
            </div>
          </div>
        </div>
      </section>

      <section className="section-block w-full bg-card" id="faq">
        <div className="page-content">
          <SectionHeader
            eyebrow="Preguntas frecuentes"
            title="Lo que necesitas saber antes de entrar."
          />

          <div className="mt-10 grid gap-4">
            {faq.map((item) => (
              <div key={item.q} className="rounded-[1.75rem] border border-border bg-background p-6 md:p-8">
                <h3 className="text-[1.5rem] md:text-[1.75rem]">{item.q}</h3>
                <p className="mt-3 max-w-3xl text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full" id="registro">
        <div className="page-content py-16 md:py-20 lg:py-24">
          <div className="rounded-[2.25rem] bg-foreground px-8 py-10 text-background md:px-12 md:py-14 lg:px-14">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-primary">Registro</p>
            <h2 className="mt-4 max-w-4xl text-background">
              Regístrate y da tu primer paso serio para entender y usar la IA con confianza.
            </h2>
            <p className="mt-6 max-w-3xl text-white/75">
              Inicio el 27 de abril. Cupo limitado a 80 personas. Si quieres perderle el miedo a la IA,
              usarla con más intención y prepararte para el siguiente nivel, este bootcamp es tu punto de partida.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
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
