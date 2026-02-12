"use client"

import { useLanguage } from '@/components/LanguageContext'

export default function SectionTestimonials() {
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'Lo que permanece después del día',
      subtitle:
        'Historias de quienes eligieron celebrar en Casanueva y encontraron algo más que un espacio.',
      testimonials: [
        {
          quote:
            'Elegimos Casanueva porque buscábamos un lugar que se sintiera nuestro, no un salón genérico. Desde la primera visita supimos que aquí podríamos celebrar con la intimidad y la calidez que queríamos. Los jardines, la luz, el servicio: todo fluyó perfecto.',
          name: 'Sofía y Andrés',
          event: 'Boda',
        },
        {
          quote:
            'No fue solo una celebración, fue una experiencia. Nuestros invitados no paraban de comentar la atmósfera del lugar: la arquitectura, los detalles, la atención. Casanueva tiene algo que no se encuentra fácilmente: elegancia sin pretensiones.',
          name: 'Mariana Velasco',
          event: 'Boda',
        },
        {
          quote:
            'Queríamos algo memorable pero sereno. Casanueva nos dio exactamente eso. El equipo nos guió en cada decisión sin imponerse. El día fue mágico, y meses después, seguimos recibiendo mensajes de amigos recordando lo especial que se sintió todo.',
          name: 'Carlos y Daniela',
          event: 'Boda',
        },
      ],
    },
    en: {
      title: 'What remains after the day',
      subtitle:
        'Stories from those who chose to celebrate at Casanueva and found more than a venue.',
      testimonials: [
        {
          quote:
            'We chose Casanueva because we wanted a place that felt like ours, not a generic hall. From the first visit, we knew we could celebrate with the intimacy and warmth we wanted. The gardens, the light, the service: everything flowed perfectly.',
          name: 'Sofia and Andres',
          event: 'Wedding',
        },
        {
          quote:
            'It was not just a celebration; it was an experience. Our guests kept talking about the atmosphere: the architecture, the details, the attention. Casanueva has something you do not easily find: elegance without pretense.',
          name: 'Mariana Velasco',
          event: 'Wedding',
        },
        {
          quote:
            'We wanted something memorable yet serene. Casanueva gave us exactly that. The team guided us through every decision without imposing. The day was magical, and months later we still receive messages from friends remembering how special everything felt.',
          name: 'Carlos and Daniela',
          event: 'Wedding',
        },
      ],
    },
  }

  const { title, subtitle, testimonials } = content[language]

  return (
    <section id="historias" className="py-24 lg:py-32 bg-stone-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl lg:text-5xl text-stone-800 mb-6">
            {title}
          </h2>
          <p className="font-sans text-lg text-stone-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="mb-6">
                <svg
                  className="w-10 h-10 text-olive-400"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              
              <p className="font-sans text-stone-600 leading-relaxed mb-6 italic">
                {testimonial.quote}
              </p>
              
              <div className="border-t border-stone-200 pt-4">
                <p className="font-serif text-stone-800 font-medium">
                  {testimonial.name}
                </p>
                <p className="font-sans text-sm text-stone-500">
                  {testimonial.event}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
