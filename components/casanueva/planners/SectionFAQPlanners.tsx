"use client"

import { useState } from 'react'
import { useLanguage } from '@/components/LanguageContext'

export default function SectionFAQPlanners() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'Preguntas frecuentes para planners',
      subtitle: 'Respuestas claras a las dudas más comunes.',
      faqs: [
        {
          question: '¿Cómo agendo una visita para planners?',
          answer:
            'Puedes agendar una visita técnica llenando el formulario de contacto o escribiéndonos directamente. Organizamos recorridos personalizados donde conoces los espacios en detalle, hablas con el equipo operativo y revisamos lineamientos, capacidades y posibilidades para tu proyecto.',
        },
        {
          question: '¿Tienen lineamientos para proveedores y montajes?',
          answer:
            'Sí. Compartimos un documento con especificaciones técnicas, restricciones de montaje, horarios de acceso, protocolos de seguridad y mejores prácticas. Todo está diseñado para proteger la experiencia sin limitar tu creatividad.',
        },
        {
          question: '¿Cómo se coordinan los tiempos del día?',
          answer:
            'Trabajamos con un timeline compartido que define horarios de montaje, pruebas de sonido, entrada de invitados, servicio y desmontaje. El equipo de coordinación en sitio está disponible para ajustar y resolver en tiempo real, asegurando que todo fluya según lo planeado.',
        },
        {
          question: '¿Qué tipo de bodas funcionan mejor aquí?',
          answer:
            'Casanueva funciona especialmente bien para celebraciones íntimas a medianas (hasta 200 personas), con estética editorial, enfoque en hospitalidad y diseño que respeta la arquitectura y naturaleza del espacio. Si tu pareja valora la calidez, el lujo sereno y la experiencia más que el espectáculo, este es su lugar.',
        },
        {
          question: '¿Qué incluye el kit para planners?',
          answer:
            'El kit contiene información técnica del venue (planos, capacidades, especificaciones), galería de imágenes editoriales, lineamientos operativos, proveedores sugeridos, y detalles de la experiencia gastronómica y de servicio. Todo lo que necesitas para presentar el espacio con confianza a tus parejas.',
        },
        {
          question: '¿Existe un programa de colaboración?',
          answer:
            'Sí. Ofrecemos condiciones preferentes para planners con quienes construimos una relación de trabajo continua. Esto incluye prioridad de fechas, acompañamiento cercano, acuerdos claros y flexibilidad en la coordinación. No es una comisión, es una alianza basada en confianza y ejecución impecable.',
        },
      ],
    },
    en: {
      title: 'Frequently asked questions for planners',
      subtitle: 'Clear answers to the most common questions.',
      faqs: [
        {
          question: 'How do I schedule a visit for planners?',
          answer:
            'You can schedule a technical visit by filling out the contact form or writing to us directly. We organize personalized tours where you explore the spaces in detail, meet the operations team, and review guidelines, capacities, and possibilities for your project.',
        },
        {
          question: 'Do you have guidelines for vendors and setup?',
          answer:
            'Yes. We share a document with technical specifications, setup restrictions, access times, safety protocols, and best practices. Everything is designed to protect the experience without limiting your creativity.',
        },
        {
          question: 'How are day-of timings coordinated?',
          answer:
            'We work with a shared timeline that defines setup hours, sound checks, guest arrival, service, and teardown. The on-site coordination team is available to adjust and resolve in real time, ensuring everything flows as planned.',
        },
        {
          question: 'What types of weddings work best here?',
          answer:
            'Casanueva works especially well for intimate to mid-size celebrations (up to 200 guests), with editorial aesthetics, a focus on hospitality, and design that respects the architecture and nature of the space. If your couple values warmth, serene luxury, and experience over spectacle, this is their place.',
        },
        {
          question: 'What does the planners kit include?',
          answer:
            'The kit includes venue technical information (floor plans, capacities, specifications), an editorial image gallery, operational guidelines, suggested vendors, and details about the culinary and service experience. Everything you need to present the space confidently to your couples.',
        },
        {
          question: 'Is there a collaboration program?',
          answer:
            'Yes. We offer preferred conditions for planners with whom we build an ongoing working relationship. This includes date priority, close support, clear agreements, and coordination flexibility. It is not a commission; it is an alliance based on trust and impeccable execution.',
        },
      ],
    },
  }

  const { title, subtitle, faqs } = content[language]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-24 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 mb-6">
            {title}
          </h2>
          <p className="font-sans text-lg md:text-xl text-stone-600">
            {subtitle}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-stone-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-stone-50 transition-colors"
              >
                <span className="font-serif text-xl text-stone-900 pr-4">
                  {faq.question}
                </span>
                <svg
                  className={`w-6 h-6 text-stone-600 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-6">
                  <p className="font-sans text-stone-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
