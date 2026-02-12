"use client"

import { useLanguage } from '@/components/LanguageContext'

export default function SectionSupport() {
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'El respaldo que se nota en el día',
      subtitle:
        'Coordinación en sitio, comunicación ágil y orden que sostiene tu ejecución. Tu pareja lo siente, tú lo aprovechas.',
      leftTitle: 'Lo que recibes',
      rightTitle: 'Lo que tu pareja siente',
      benefits: [
        {
          title: 'Tiempos de respuesta ágiles',
          description:
            'Comunicación directa y respuesta oportuna a cada consulta durante el proceso.',
        },
        {
          title: 'Coordinación en sitio',
          description:
            'Equipo presente para resolver, ajustar y apoyar durante montaje y evento.',
        },
        {
          title: 'Checklists compartidos',
          description:
            'Documentos claros con tiempos, responsabilidades y protocolos acordados.',
        },
        {
          title: 'Orden logístico',
          description:
            'Accesos, estacionamiento, áreas de servicio y flujo operativo bien definidos.',
        },
      ],
      rightParagraphs: [
        'Mientras tú ejecutas con precisión, tu pareja experimenta calidez sin fisuras. El servicio fluye, los detalles se resuelven sin ruido y la hospitalidad abraza cada momento.',
        'Eso es lo que protege tu firma: un venue que sostiene la magia que tú diseñaste.',
      ],
    },
    en: {
      title: 'Support you feel on the day',
      subtitle:
        'On-site coordination, agile communication, and order that supports your execution. Your couple feels it; you benefit from it.',
      leftTitle: 'What you receive',
      rightTitle: 'What your couple feels',
      benefits: [
        {
          title: 'Fast response times',
          description:
            'Direct communication and timely responses to every inquiry during the process.',
        },
        {
          title: 'On-site coordination',
          description:
            'A present team to solve, adjust, and support during setup and the event.',
        },
        {
          title: 'Shared checklists',
          description:
            'Clear documents with timing, responsibilities, and agreed protocols.',
        },
        {
          title: 'Logistical order',
          description:
            'Defined access, parking, service areas, and operational flow.',
        },
      ],
      rightParagraphs: [
        'While you execute with precision, your couple experiences seamless warmth. Service flows, details are resolved quietly, and hospitality embraces every moment.',
        'That is what protects your signature: a venue that sustains the magic you designed.',
      ],
    },
  }

  const { title, subtitle, leftTitle, rightTitle, benefits, rightParagraphs } =
    content[language]
  return (
    <section id="soporte" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 mb-6">
            {title}
          </h2>
          <p className="font-sans text-lg md:text-xl text-stone-600">
            {subtitle}
          </p>
        </div>

        {/* Two Columns */}
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left: What the planner gets */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl md:text-3xl text-stone-900 mb-6">
              {leftTitle}
            </h3>
            
            <div className="space-y-4">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-stone-900 text-stone-50 flex items-center justify-center text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-sans font-medium text-stone-900 mb-1">
                      {benefit.title}
                    </h4>
                    <p className="font-sans text-sm text-stone-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: What the couple feels */}
          <div className="bg-stone-50 p-8 rounded-lg border border-stone-200">
            <h3 className="font-serif text-2xl md:text-3xl text-stone-900 mb-6">
              {rightTitle}
            </h3>
            {rightParagraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={`font-sans text-stone-600 leading-relaxed${
                  index === 0 ? ' mb-4' : ''
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
