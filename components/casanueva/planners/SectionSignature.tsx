"use client"

import { useLanguage } from '@/components/LanguageContext'

export default function SectionSignature() {
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'El sello de Las Mañanitas',
      subtitle:
        'Casanueva nace del legado de hospitalidad y gastronomía que Las Mañanitas ha cultivado desde hace más de 70 años.',
      stats: [
        { value: '70+', label: 'Años de tradición' },
        { value: 'Hospitalidad', label: 'Madura y confiable' },
        { value: 'Gastronomía', label: 'Excelencia reconocida' },
      ],
      paragraphs: [
        'Este no es un venue improvisado. Es un espacio que respira la madurez operativa de una marca que entiende el servicio, el detalle y el ritmo de una celebración de alto nivel.',
        'Cuando trabajas con Casanueva, trabajas con la autoridad de Las Mañanitas: un respaldo que tu pareja reconoce y que tu operación agradece.',
      ],
    },
    en: {
      title: 'The Las Mañanitas signature',
      subtitle:
        'Casanueva is born from the hospitality and culinary legacy that Las Mañanitas has cultivated for more than 70 years.',
      stats: [
        { value: '70+', label: 'Years of tradition' },
        { value: 'Hospitality', label: 'Mature and reliable' },
        { value: 'Cuisine', label: 'Recognized excellence' },
      ],
      paragraphs: [
        'This is not an improvised venue. It is a space that breathes the operational maturity of a brand that understands service, detail, and the rhythm of a high-level celebration.',
        'When you work with Casanueva, you work with the authority of Las Mañanitas: support your couple recognizes and your operation appreciates.',
      ],
    },
  }

  const { title, subtitle, stats, paragraphs } = content[language]
  return (
    <section id="respaldo" className="py-24 md:py-32 bg-stone-900 text-stone-50">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
            {title}
          </h2>
          <p className="font-sans text-lg md:text-xl text-stone-300 max-w-3xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {stats.map((stat) => (
            <div key={stat.value} className="text-center">
              <div className="font-serif text-3xl md:text-4xl mb-2">
                {stat.value}
              </div>
              <div className="font-sans text-sm text-stone-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="max-w-3xl mx-auto">
          {paragraphs.map((paragraph, index) => (
            <p
              key={paragraph}
              className={`font-sans text-stone-300 leading-relaxed${
                index === 0 ? ' mb-6' : ''
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
