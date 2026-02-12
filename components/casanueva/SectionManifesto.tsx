"use client"

import Image from 'next/image'
import { useLanguage } from '@/components/LanguageContext'

export default function SectionManifesto() {
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'La esencia de celebrar con encanto',
      paragraphs: [
        'En el corazón de Cuernavaca, Casanueva es un refugio donde el tiempo se mueve distinto. Aquí, la hospitalidad no se aprende: se respira. Cada detalle responde a décadas de gestos refinados y atención genuina.',
        'Los jardines abrazan. Los rincones cuentan historias. La luz natural dibuja atmósferas que cambian con las horas. No hay prisa. Solo el ritmo justo para que cada momento se sienta completo.',
        'Celebrar aquí es regresar a lo esencial: encuentros verdaderos, belleza honesta, lujo sutil.',
      ],
      quote: 'Una casa que sabe recibir. Un lugar que permanece.',
      imageAlt: 'Interior de Casanueva con arquitectura y naturaleza',
    },
    en: {
      title: 'The essence of celebrating with charm',
      paragraphs: [
        'In the heart of Cuernavaca, Casanueva is a refuge where time moves differently. Here, hospitality is not learned: it is felt. Every detail reflects decades of refined gestures and genuine care.',
        'The gardens embrace. The corners tell stories. Natural light sketches atmospheres that shift with the hours. There is no rush. Only the right rhythm so each moment feels complete.',
        'Celebrating here is a return to the essential: true encounters, honest beauty, subtle luxury.',
      ],
      quote: 'A house that knows how to host. A place that remains.',
      imageAlt: 'Casanueva interior with architecture and nature',
    },
  }

  const { title, paragraphs, quote, imageAlt } = content[language]

  return (
    <section id="esencia" className="py-24 lg:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Column */}
          <div className="space-y-6">
            <h2 className="font-serif text-4xl lg:text-5xl text-stone-800 mb-8">
              {title}
            </h2>
            <div className="space-y-4 text-stone-600 font-sans text-lg leading-relaxed">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p className="text-xl font-serif italic text-stone-800 pt-4">
                {quote}
              </p>
            </div>
          </div>

          {/* Image Column */}
          <div className="relative w-full h-[480px] lg:h-[624px] rounded overflow-hidden shadow-xl">
            <Image
              src="/images/casanueva/DSC09444.jpg"
              alt={imageAlt}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
