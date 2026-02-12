"use client"

import { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/components/LanguageContext'

export default function SectionSpacesGallery() {
  const [isExpanded, setIsExpanded] = useState(false)
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'Jardines, tradición y encanto',
      subtitle: 'Cada espacio invita a celebrar.',
      ctaCollapsed: 'Ver galería completa',
      ctaExpanded: 'Ver menos',
      spaces: [
        { id: 1, caption: 'Verde que envuelve, silencio que acompaña.', image: '/images/casanueva/bodas-1.jpg' },
        { id: 2, caption: 'Texturas vivas, elegancia sin pretensión.', image: '/images/casanueva/bodas-2.jpg' },
        { id: 3, caption: 'Sombras suaves, encuentros íntimos.', image: '/images/casanueva/bodas-3.jpg' },
        { id: 4, caption: 'Rincones que respiran, luz que transforma.', image: '/images/casanueva/bodas-4.jpg' },
        { id: 5, caption: 'Arcos que enmarcan, jardines que invitan.', image: '/images/casanueva/bodas-5.jpg' },
        { id: 6, caption: 'Atmósferas serenas, memorias permanentes.', image: '/images/casanueva/bodas-6.jpg' },
        { id: 7, caption: 'Rincones donde el tiempo se detiene.', image: '/images/casanueva/bodas-7.jpg' },
        { id: 8, caption: 'Naturaleza que respira, espacios que acogen.', image: '/images/casanueva/bodas-8.jpg' },
        { id: 9, caption: 'Detalles que permanecen en la memoria.', image: '/images/casanueva/bodas-10.jpg' },
        { id: 10, caption: 'Horizontes cálidos, atmósferas íntimas.', image: '/images/casanueva/bodas-11.jpg' },
        { id: 11, caption: 'Arquitectura y tradición en diálogo.', image: '/images/casanueva/bodas-12.jpg' },
        { id: 12, caption: 'Refugio sereno para celebrar en calma.', image: '/images/casanueva/bodas-13.jpg' },
        { id: 13, caption: 'Luz que dibuja historias en cada rincón.', image: '/images/casanueva/bodas-14.jpg' },
        { id: 14, caption: 'Espacios que invitan al encuentro genuino.', image: '/images/casanueva/bodas-16.jpg' },
        { id: 15, caption: 'Belleza discreta, elegancia atemporal.', image: '/images/casanueva/bodas-17.jpg' },
        { id: 16, caption: 'Jardines que cuentan su propia historia.', image: '/images/casanueva/bodas-18.jpg' },
        { id: 17, caption: 'Cada detalle, una promesa de calidez.', image: '/images/casanueva/bodas-19.jpg' },
        { id: 18, caption: 'Arquitectura que abraza y protege.', image: '/images/casanueva/bodas-20.jpg' },
        { id: 19, caption: 'Momentos que merecen espacios especiales.', image: '/images/casanueva/bodas-21.jpg' },
        { id: 20, caption: 'Tradición viva en cada detalle.', image: '/images/casanueva/bodas-22.jpg' },
        { id: 21, caption: 'Atmósferas que transforman celebraciones.', image: '/images/casanueva/bodas-23.jpg' },
        { id: 22, caption: 'Rincones íntimos para conversaciones profundas.', image: '/images/casanueva/bodas-24.jpg' },
        { id: 23, caption: 'Naturaleza generosa, hospitalidad cálida.', image: '/images/casanueva/bodas-25.jpg' },
        { id: 24, caption: 'Espacios que honran cada momento.', image: '/images/casanueva/bodas-26.jpg' },
        { id: 25, caption: 'Texturas que invitan al tacto y la mirada.', image: '/images/casanueva/DSC09129.jpg' },
        { id: 26, caption: 'Refugios de belleza y tranquilidad.', image: '/images/casanueva/DSC09376.jpg' },
        { id: 27, caption: 'Cada ángulo revela una nueva perspectiva.', image: '/images/casanueva/DSC09433.jpg' },
        { id: 28, caption: 'Lujo silencioso, elegancia sin esfuerzo.', image: '/images/casanueva/DSC09444.jpg' },
        { id: 29, caption: 'Lugares donde los recuerdos se tejen.', image: '/images/casanueva/023A7478.jpeg' },
        { id: 30, caption: 'Un espacio que se siente hogar.', image: '/images/casanueva/023A7481.jpeg' },
      ],
    },
    en: {
      title: 'Gardens, tradition, and charm',
      subtitle: 'Each space invites celebration.',
      ctaCollapsed: 'View full gallery',
      ctaExpanded: 'Show less',
      spaces: [
        { id: 1, caption: 'Green that embraces, silence that accompanies.', image: '/images/casanueva/bodas-1.jpg' },
        { id: 2, caption: 'Living textures, elegance without pretense.', image: '/images/casanueva/bodas-2.jpg' },
        { id: 3, caption: 'Soft shadows, intimate encounters.', image: '/images/casanueva/bodas-3.jpg' },
        { id: 4, caption: 'Corners that breathe, light that transforms.', image: '/images/casanueva/bodas-4.jpg' },
        { id: 5, caption: 'Arches that frame, gardens that invite.', image: '/images/casanueva/bodas-5.jpg' },
        { id: 6, caption: 'Serene atmospheres, lasting memories.', image: '/images/casanueva/bodas-6.jpg' },
        { id: 7, caption: 'Corners where time stands still.', image: '/images/casanueva/bodas-7.jpg' },
        { id: 8, caption: 'Nature that breathes, spaces that welcome.', image: '/images/casanueva/bodas-8.jpg' },
        { id: 9, caption: 'Details that stay in memory.', image: '/images/casanueva/bodas-10.jpg' },
        { id: 10, caption: 'Warm horizons, intimate atmospheres.', image: '/images/casanueva/bodas-11.jpg' },
        { id: 11, caption: 'Architecture and tradition in dialogue.', image: '/images/casanueva/bodas-12.jpg' },
        { id: 12, caption: 'Serene refuge to celebrate in calm.', image: '/images/casanueva/bodas-13.jpg' },
        { id: 13, caption: 'Light that sketches stories in every corner.', image: '/images/casanueva/bodas-14.jpg' },
        { id: 14, caption: 'Spaces that invite genuine encounters.', image: '/images/casanueva/bodas-16.jpg' },
        { id: 15, caption: 'Quiet beauty, timeless elegance.', image: '/images/casanueva/bodas-17.jpg' },
        { id: 16, caption: 'Gardens that tell their own story.', image: '/images/casanueva/bodas-18.jpg' },
        { id: 17, caption: 'Every detail, a promise of warmth.', image: '/images/casanueva/bodas-19.jpg' },
        { id: 18, caption: 'Architecture that embraces and protects.', image: '/images/casanueva/bodas-20.jpg' },
        { id: 19, caption: 'Moments that deserve special spaces.', image: '/images/casanueva/bodas-21.jpg' },
        { id: 20, caption: 'Living tradition in every detail.', image: '/images/casanueva/bodas-22.jpg' },
        { id: 21, caption: 'Atmospheres that transform celebrations.', image: '/images/casanueva/bodas-23.jpg' },
        { id: 22, caption: 'Intimate corners for deep conversations.', image: '/images/casanueva/bodas-24.jpg' },
        { id: 23, caption: 'Generous nature, warm hospitality.', image: '/images/casanueva/bodas-25.jpg' },
        { id: 24, caption: 'Spaces that honor every moment.', image: '/images/casanueva/bodas-26.jpg' },
        { id: 25, caption: 'Textures that invite touch and gaze.', image: '/images/casanueva/DSC09129.jpg' },
        { id: 26, caption: 'Refuges of beauty and calm.', image: '/images/casanueva/DSC09376.jpg' },
        { id: 27, caption: 'Every angle reveals a new perspective.', image: '/images/casanueva/DSC09433.jpg' },
        { id: 28, caption: 'Quiet luxury, effortless elegance.', image: '/images/casanueva/DSC09444.jpg' },
        { id: 29, caption: 'Places where memories are woven.', image: '/images/casanueva/023A7478.jpeg' },
        { id: 30, caption: 'A space that feels like home.', image: '/images/casanueva/023A7481.jpeg' },
      ],
    },
  }

  const { title, subtitle, ctaCollapsed, ctaExpanded, spaces } = content[language]

  const displayedSpaces = isExpanded ? spaces : spaces.slice(0, 6)

  return (
    <section id="espacios" className="py-24 lg:py-32 bg-stone-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl lg:text-5xl text-stone-800 mb-6">
            {title}
          </h2>
          <p className="font-sans text-lg text-stone-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Uniform Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {displayedSpaces.map((space) => (
            <div
              key={space.id}
              className="group relative overflow-hidden rounded shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="relative h-80">
                <Image
                  src={space.image}
                  alt={space.caption}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-stone-900/80 to-transparent p-6">
                <p className="font-sans text-stone-100 text-sm italic">
                  {space.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-block border-2 border-olive-600 text-olive-700 px-8 py-3 rounded hover:bg-olive-600 hover:text-white transition-all duration-300 font-sans font-medium"
          >
            {isExpanded ? ctaExpanded : ctaCollapsed}
          </button>
        </div>
      </div>
    </section>
  )
}
