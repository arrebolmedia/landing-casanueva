"use client"

import { useState } from 'react'
import { useLanguage } from '@/components/LanguageContext'

export default function SectionDetailsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'Para quienes buscan lo extraordinario sin exceso',
      idealForTitle: 'Casanueva es para ustedes si:',
      idealFor: [
        'Buscan un lugar con historia y personalidad, no un espacio genérico.',
        'Valoran la naturaleza y la arquitectura como parte de la experiencia.',
        'Prefieren el lujo discreto sobre lo ostentoso.',
        'Quieren servicio atento que no invada el momento.',
        'Desean una celebración íntima aunque sea numerosa.',
      ],
      faqTitle: 'Preguntas comunes',
      faqs: [
        {
          question: '¿Cómo agendamos una visita?',
          answer:
            'Escríbenos por WhatsApp y coordinamos recorridos personalizados en horarios flexibles, siempre con acompañamiento de nuestro equipo para conocer el espacio y resolver todas las dudas.',
        },
        {
          question: '¿Con cuánta anticipación recomiendan reservar?',
          answer:
            'Recomendamos contactarnos con al menos un año de anticipación, especialmente para fechas en temporada alta. Sin embargo, siempre revisamos disponibilidad y buscamos la mejor opción para cada caso.',
        },
        {
          question: '¿Cuentan con opciones gastronómicas?',
          answer:
            'Sí. Trabajamos con la tradición culinaria de Las Mañanitas, con propuestas diseñadas por nuestro equipo gastronómico. Cada menú utiliza ingredientes de la más alta calidad y presentación impecable.',
        },
        {
          question: '¿Se puede personalizar el layout?',
          answer:
            'Absolutamente. El espacio es versátil y se adapta. Durante la asesoría, diseñamos juntos la distribución ideal según el flujo de la celebración, el número de invitados y la atmósfera deseada.',
        },
        {
          question: '¿Qué incluye el acompañamiento?',
          answer:
            'Incluye asesoría desde la primera visita, coordinación el día del evento, equipo de servicio completo y atención a cada detalle operativo. El objetivo es que solo disfrutes, sin preocupaciones logísticas.',
        },
      ],
    },
    en: {
      title: 'For those seeking the extraordinary without excess',
      idealForTitle: 'Casanueva is for you if:',
      idealFor: [
        'You seek a place with history and personality, not a generic venue.',
        'You value nature and architecture as part of the experience.',
        'You prefer discreet luxury over the ostentatious.',
        'You want attentive service that does not intrude on the moment.',
        'You want an intimate celebration even if it is large.',
      ],
      faqTitle: 'Common questions',
      faqs: [
        {
          question: 'How do we schedule a visit?',
          answer:
            'Message us on WhatsApp and we will coordinate personalized tours with flexible times, always with our team accompanying you to explore the space and answer every question.',
        },
        {
          question: 'How far in advance do you recommend booking?',
          answer:
            'We recommend contacting us at least a year in advance, especially for peak-season dates. Even so, we always check availability and look for the best option for each case.',
        },
        {
          question: 'Do you offer culinary options?',
          answer:
            'Yes. We work with the culinary tradition of Las Mañanitas, with proposals designed by our culinary team. Each menu uses the highest-quality ingredients with impeccable presentation.',
        },
        {
          question: 'Can the layout be customized?',
          answer:
            'Absolutely. The space is versatile and adaptable. During the guidance process, we design the ideal layout together based on the celebration flow, guest count, and desired atmosphere.',
        },
        {
          question: 'What does the accompaniment include?',
          answer:
            'It includes guidance from the first visit, coordination on the day of the event, a full service team, and attention to every operational detail. The goal is for you to simply enjoy, without logistical worries.',
        },
      ],
    },
  }

  const { title, idealForTitle, idealFor, faqTitle, faqs } = content[language]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="detalles" className="py-24 lg:py-32 bg-stone-50">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl lg:text-5xl text-stone-800 mb-6">
            {title}
          </h2>
        </div>

        {/* Ideal For Section */}
        <div className="mb-16">
          <h3 className="font-serif text-2xl text-stone-800 mb-6 text-center">
            {idealForTitle}
          </h3>
          <div className="bg-white rounded-lg p-8 lg:p-12 shadow-md">
            <ul className="space-y-4">
              {idealFor.map((item, index) => (
                <li key={index} className="flex items-start">
                  <svg
                    className="w-6 h-6 text-olive-600 mr-3 mt-0.5 flex-shrink-0"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-sans text-stone-600 text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* FAQ Section */}
        <div>
          <h3 className="font-serif text-2xl text-stone-800 mb-6 text-center">
            {faqTitle}
          </h3>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-stone-50 transition-colors duration-200"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-sans font-medium text-stone-800 text-lg pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-stone-600 flex-shrink-0 transition-transform duration-200 ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-5 pt-2">
                    <p className="font-sans text-stone-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
