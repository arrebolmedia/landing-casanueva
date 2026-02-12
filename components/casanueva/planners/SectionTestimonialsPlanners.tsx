"use client"

import { useLanguage } from '@/components/LanguageContext'

export default function SectionTestimonialsPlanners() {
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'Cuando todo fluye, tu firma brilla',
      subtitle: 'Planners que entienden el valor de trabajar con un venue confiable.',
      testimonials: [
        {
          quote:
            'La coordinación con el equipo de Casanueva fue impecable. Todo fluyó exactamente como lo planeamos, sin fricciones ni sorpresas. Mi pareja estaba feliz y yo pude trabajar con tranquilidad.',
          author: 'Ana Sofía Morales',
          role: 'Wedding Planner',
        },
        {
          quote:
            'Los espacios fotografían hermoso sin necesidad de forzar nada. La luz natural, la arquitectura limpia y el servicio discreto hacen que mi trabajo luzca mucho mejor. Es un venue que protege mi firma.',
          author: 'Roberto Navarro',
          role: 'Wedding Planner',
        },
        {
          quote:
            'Lo que más valoro es la claridad operativa. Desde los lineamientos hasta el día del evento, todo está bien comunicado y ejecutado. Es un alivio trabajar con un equipo que entiende nuestro ritmo.',
          author: 'Lucía Fernández',
          role: 'Wedding Planner',
        },
      ],
    },
    en: {
      title: 'When everything flows, your signature shines',
      subtitle: 'Planners who understand the value of working with a reliable venue.',
      testimonials: [
        {
          quote:
            'Coordination with the Casanueva team was impeccable. Everything flowed exactly as we planned, with no friction or surprises. My couple was happy and I was able to work calmly.',
          author: 'Ana Sofia Morales',
          role: 'Wedding Planner',
        },
        {
          quote:
            'The spaces photograph beautifully without forcing anything. The natural light, clean architecture, and discreet service make my work look much better. It is a venue that protects my signature.',
          author: 'Roberto Navarro',
          role: 'Wedding Planner',
        },
        {
          quote:
            'What I value most is operational clarity. From guidelines to the event day, everything is well communicated and executed. It is a relief to work with a team that understands our rhythm.',
          author: 'Lucia Fernandez',
          role: 'Wedding Planner',
        },
      ],
    },
  }

  const { title, subtitle, testimonials } = content[language]

  return (
    <section id="testimonios" className="py-24 md:py-32 bg-stone-50">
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

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg border border-stone-200"
            >
              {/* Quote Icon */}
              <div className="text-stone-300 mb-4">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                </svg>
              </div>

              {/* Quote */}
              <p className="font-sans text-stone-700 leading-relaxed mb-6">
                {testimonial.quote}
              </p>

              {/* Author */}
              <div>
                <div className="font-serif text-lg text-stone-900">
                  {testimonial.author}
                </div>
                <div className="font-sans text-sm text-stone-500">
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
