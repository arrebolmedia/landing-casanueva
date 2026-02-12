"use client"

import { useLanguage } from '@/components/LanguageContext'

export default function SectionAlliancePillars() {
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'Una alianza pensada para planners',
      subtitle:
        'Trabajamos para que tu operación fluya, tu pareja se sienta cuidada y tu firma brille sin obstáculos.',
      pillars: [
        {
          title: 'Operación sin fricción',
          description:
            'Tiempos claros, coordinación ágil, equipos ajustados. Todo funciona para que tu ejecución sea impecable.',
        },
        {
          title: 'Hospitalidad que sostiene',
          description:
            'Desde el primer contacto hasta el cierre, acompañamos cada paso con calidez, profesionalismo y respuesta oportuna.',
        },
        {
          title: 'Estética editorial, atemporal',
          description:
            'Arquitectura que fotografía bien sin esfuerzo. Espacios con luz natural, texturas nobles y vocabulario visual limpio.',
        },
        {
          title: 'Flexibilidad con estructura',
          description:
            'Lineamientos claros que protegen la experiencia, con apertura para que tu visión creativa tome forma.',
        },
      ],
    },
    en: {
      title: 'An alliance designed for planners',
      subtitle:
        'We work so your operation flows, your couple feels cared for, and your signature shines without obstacles.',
      pillars: [
        {
          title: 'Frictionless operations',
          description:
            'Clear timelines, agile coordination, right-sized teams. Everything works so your execution is impeccable.',
        },
        {
          title: 'Hospitality that supports',
          description:
            'From first contact to close-out, we accompany each step with warmth, professionalism, and timely responses.',
        },
        {
          title: 'Editorial, timeless aesthetics',
          description:
            'Architecture that photographs beautifully without effort. Spaces with natural light, noble textures, and clean visual language.',
        },
        {
          title: 'Flexibility with structure',
          description:
            'Clear guidelines that protect the experience, with openness for your creative vision to take shape.',
        },
      ],
    },
  }

  const { title, subtitle, pillars } = content[language]

  return (
    <section id="propuesta" className="py-24 md:py-32 bg-stone-50">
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

        {/* Pillars Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg border border-stone-200 hover:border-stone-300 transition-all duration-300 hover:shadow-md"
            >
              <h3 className="font-serif text-2xl text-stone-900 mb-4">
                {pillar.title}
              </h3>
              <p className="font-sans text-stone-600 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
