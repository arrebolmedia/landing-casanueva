"use client"

import Image from 'next/image'
import { useLanguage } from '@/components/LanguageContext'

export default function SectionSpacesGallery() {
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'Arquitectura que enmarca la naturaleza',
      subtitle:
        'Espacios diseñados para que tu trabajo luzca, tu pareja respire y cada ángulo cuente una historia elegante.',
      cta: 'Ver espacios',
      spaces: [
        {
          caption: 'Luz natural que estiliza cada escena.',
          alt: 'Espacio con luz natural',
          image: '/images/casanueva/bodas-1.jpg',
        },
        {
          caption: 'Jardines que dan aire a la logística.',
          alt: 'Jardines del venue',
          image: '/images/casanueva/bodas-2.jpg',
        },
        {
          caption: 'Texturas clásicas, lujo sereno.',
          alt: 'Texturas y detalles arquitectónicos',
          image: '/images/casanueva/bodas-3.jpg',
        },
        {
          caption: 'Arquitectura que resuelve sin competir.',
          alt: 'Arquitectura del espacio',
          image: '/images/casanueva/bodas-4.jpg',
        },
        {
          caption: 'Espacios que respiran, fiestas que fluyen.',
          alt: 'Espacios amplios',
          image: '/images/casanueva/bodas-5.jpg',
        },
        {
          caption: 'Un lienzo atemporal para tu firma.',
          alt: 'Vista general del venue',
          image: '/images/casanueva/bodas-6.jpg',
        },
      ],
    },
    en: {
      title: 'Architecture that frames nature',
      subtitle:
        'Spaces designed so your work shines, your couple breathes, and every angle tells an elegant story.',
      cta: 'View spaces',
      spaces: [
        {
          caption: 'Natural light that elevates every scene.',
          alt: 'Space with natural light',
          image: '/images/casanueva/bodas-1.jpg',
        },
        {
          caption: 'Gardens that give breathing room to logistics.',
          alt: 'Venue gardens',
          image: '/images/casanueva/bodas-2.jpg',
        },
        {
          caption: 'Classic textures, serene luxury.',
          alt: 'Architectural textures and details',
          image: '/images/casanueva/bodas-3.jpg',
        },
        {
          caption: 'Architecture that supports without competing.',
          alt: 'Venue architecture',
          image: '/images/casanueva/bodas-4.jpg',
        },
        {
          caption: 'Spaces that breathe, celebrations that flow.',
          alt: 'Open spaces',
          image: '/images/casanueva/bodas-5.jpg',
        },
        {
          caption: 'A timeless canvas for your signature.',
          alt: 'Venue overview',
          image: '/images/casanueva/bodas-6.jpg',
        },
      ],
    },
  }

  const { title, subtitle, cta, spaces } = content[language]

  return (
    <section id="espacios" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 mb-6">
            {title}
          </h2>
          <p className="font-sans text-lg md:text-xl text-stone-600 mb-8">
            {subtitle}
          </p>
          <a
            href="#contacto"
            className="inline-block border-2 border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white px-8 py-3 rounded transition-all duration-300 font-sans font-medium"
          >
            {cta}
          </a>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {spaces.map((space, index) => (
            <div
              key={index}
              className="group relative aspect-[4/5] bg-stone-200 rounded-lg overflow-hidden"
            >
              <Image
                src={space.image}
                alt={space.alt}
                fill
                className="object-cover"
              />
              
              {/* Caption Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="font-serif text-white text-lg">
                    {space.caption}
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
