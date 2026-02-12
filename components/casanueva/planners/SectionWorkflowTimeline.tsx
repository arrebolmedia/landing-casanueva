"use client"

import { useLanguage } from '@/components/LanguageContext'

export default function SectionWorkflowTimeline() {
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'Un proceso claro, una ejecución impecable',
      subtitle:
        'Desde el primer contacto hasta el último detalle, nuestro workflow está diseñado para proteger tu operación.',
      steps: [
        {
          number: '01',
          title: 'Primera llamada y visión',
          description:
            'Conversamos sobre tu proyecto, necesidades y estilo. Entendemos tu firma y lo que buscas para esta pareja.',
        },
        {
          number: '02',
          title: 'Visita técnica y recorrido',
          description:
            'Conoces los espacios en detalle, con información operativa, logística y tiempos. Respondemos todas tus dudas.',
        },
        {
          number: '03',
          title: 'Propuesta y lineamientos',
          description:
            'Recibes documento con capacidades, restricciones, proveedores sugeridos y condiciones claras para la colaboración.',
        },
        {
          number: '04',
          title: 'Preproducción y coordinación',
          description:
            'Agenda de montaje, timeline del día, contactos directos y checklists compartidos. Todo coordinado con transparencia.',
        },
        {
          number: '05',
          title: 'Ejecución y cierre',
          description:
            'Acompañamiento en sitio, respuesta inmediata a imprevistos y cierre ordenado. Tu pareja vive la magia, tú trabajas en calma.',
        },
      ],
    },
    en: {
      title: 'A clear process, impeccable execution',
      subtitle:
        'From the first contact to the final detail, our workflow is designed to protect your operation.',
      steps: [
        {
          number: '01',
          title: 'First call and vision',
          description:
            'We discuss your project, needs, and style. We understand your signature and what you seek for this couple.',
        },
        {
          number: '02',
          title: 'Technical visit and walkthrough',
          description:
            'You get to know the spaces in detail, with operational, logistics, and timing information. We answer every question.',
        },
        {
          number: '03',
          title: 'Proposal and guidelines',
          description:
            'You receive a document with capacities, restrictions, suggested vendors, and clear collaboration terms.',
        },
        {
          number: '04',
          title: 'Pre-production and coordination',
          description:
            'Setup schedule, day-of timeline, direct contacts, and shared checklists. Everything coordinated with transparency.',
        },
        {
          number: '05',
          title: 'Execution and close-out',
          description:
            'On-site support, immediate response to issues, and orderly close-out. Your couple experiences the magic; you work calmly.',
        },
      ],
    },
  }

  const { title, subtitle, steps } = content[language]

  return (
    <section id="workflow" className="py-24 md:py-32 bg-stone-100">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 mb-6">
            {title}
          </h2>
          <p className="font-sans text-lg md:text-xl text-stone-600">
            {subtitle}
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex gap-6 md:gap-8 items-start"
            >
              {/* Number */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-stone-900 text-stone-50 flex items-center justify-center font-serif text-xl md:text-2xl">
                  {step.number}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 bg-white p-6 md:p-8 rounded-lg border border-stone-200">
                <h3 className="font-serif text-2xl md:text-3xl text-stone-900 mb-3">
                  {step.title}
                </h3>
                <p className="font-sans text-stone-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
