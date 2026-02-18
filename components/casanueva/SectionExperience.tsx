"use client"

import { useLanguage } from '@/components/LanguageContext'

export default function SectionExperience() {
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'Una experiencia que se siente hogar',
      subtitle:
        'Desde el primer encuentro hasta el último recuerdo, cada etapa está pensada para sentirse natural y extraordinaria.',
      cta: 'Conoce cómo se vive',
      phases: [
        {
          title: 'Antes',
          content: [
            'Desde la primera visita, el espacio se siente propio. Recorremos juntos cada jardín, cada sala.',
            'La asesoría personalizada traduce deseos en realidad. Sin formularios, sin prisa.',
            'Cada detalle se ajusta con calma: el flujo, la atmósfera, los tiempos.',
          ],
        },
        {
          title: 'Durante',
          content: [
            'El día llega y todo fluye. La arquitectura y la naturaleza son escenario discreto.',
            'El equipo anticipa cada necesidad sin invadir el momento. Servicio que se siente invisible.',
            'Los invitados se mueven libres entre jardines iluminados, salones cálidos, rincones íntimos.',
          ],
        },
        {
          title: 'Después',
          content: [
            'Lo que permanece no es solo la memoria del evento, sino la sensación de haber habitado un lugar especial.',
            'La experiencia queda grabada en los detalles: la luz perfecta, el aroma del jardín, las conversaciones sin apuro.',
            'Casanueva se convierte en parte de la historia que se cuenta una y otra vez.',
          ],
        },
      ],
    },
    en: {
      title: 'An experience that feels like home',
      subtitle:
        'From the first meeting to the final memory, every stage is designed to feel natural and extraordinary.',
      cta: 'See how it feels',
      phases: [
        {
          title: 'Before',
          content: [
            'From the first visit, the space feels like yours. We walk each garden and every room together.',
            'Personal guidance turns wishes into reality. No forms, no rush.',
            'Every detail is adjusted with calm: flow, atmosphere, timing.',
          ],
        },
        {
          title: 'During',
          content: [
            'The day arrives and everything flows. Architecture and nature provide a discreet stage.',
            'The team anticipates every need without intruding. Service that feels invisible.',
            'Guests move freely between lit gardens, warm rooms, intimate corners.',
          ],
        },
        {
          title: 'After',
          content: [
            'What remains is not only the memory of the event, but the feeling of having inhabited a special place.',
            'The experience is etched in details: perfect light, the garden aroma, unhurried conversations.',
            'Casanueva becomes part of the story told again and again.',
          ],
        },
      ],
    },
  }

  const { title, subtitle, cta, phases } = content[language]
  const whatsappNumber = '527773529395'
  const whatsappMessage = encodeURIComponent(
    language === 'es'
      ? 'Hola, visité el sitio web de Casanueva by Las Mañanitas y me gustaría recibir más información.'
      : "Hello, I visited the Casanueva by Las Mañanitas website and I'd love to receive more information."
  )

  return (
    <section id="experiencia" className="py-24 lg:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl lg:text-5xl text-stone-800 mb-6">
            {title}
          </h2>
          <p className="font-sans text-lg text-stone-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Experience Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-12">
          {phases.map((phase, index) => (
            <div
              key={phase.title}
              className="bg-white rounded-lg p-8 shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="mb-6">
                <span className="text-stone-400 font-sans text-sm">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif text-3xl text-stone-800 mt-2">
                  {phase.title}
                </h3>
              </div>
              <div className="space-y-4">
                {phase.content.map((paragraph, idx) => (
                  <p key={idx} className="font-sans text-stone-600 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border-2 border-olive-600 text-olive-700 px-8 py-3 rounded hover:bg-olive-600 hover:text-white transition-all duration-300 font-sans font-medium"
          >
            {cta}
          </a>
        </div>
      </div>
    </section>
  )
}
