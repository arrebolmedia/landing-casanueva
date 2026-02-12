"use client"

import { useLanguage } from '@/components/LanguageContext'

export default function HeroEditorial() {
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'Casanueva: el escenario perfecto para su celebración',
      description:
        'Arquitectura clásica, jardines vivos y una atmósfera cálida que transforma cada boda en un recuerdo eterno.',
      cta: 'Agenda una visita',
      trust: 'Visitas con asesoría personalizada',
      whatsappMessage:
        'Hola, visité el sitio web de Casanueva by Las Mañanitas y me gustaría recibir más información.',
    },
    en: {
      title: 'Casanueva: the perfect stage for your celebration',
      description:
        'Classic architecture, living gardens, and a warm atmosphere that turns each wedding into an enduring memory.',
      cta: 'Schedule a visit',
      trust: 'Visits with personalized guidance',
      whatsappMessage:
        "Hello, I visited the Casanueva by Las Mañanitas website and I'd love to receive more information.",
    },
  }

  const { title, description, cta, trust, whatsappMessage } = content[language]

  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background - Responsive */}
      <div className="absolute inset-0 z-0">
        {/* Video Vertical para móvil */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="md:hidden w-full h-full object-cover"
          poster="/images/casanueva/hero-poster.jpg"
        >
          <source src="/videos/Editorial_2.2_compressed.mp4" type="video/mp4" />
        </video>
        
        {/* Video Horizontal para desktop */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="hidden md:block w-full h-full object-cover"
          poster="/images/casanueva/hero-poster.jpg"
        >
          <source src="/videos/Editorial_Wedding_Video_compressed.mp4" type="video/mp4" />
        </video>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-stone-900/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center text-stone-50">
        <h1 className="font-serif font-light text-5xl md:text-6xl lg:text-7xl mb-6 text-balance">
          {title}
        </h1>
        <p className="font-sans font-light text-lg md:text-xl lg:text-2xl mb-12 text-stone-200 max-w-3xl mx-auto text-balance">
          {description}
        </p>

        {/* CTAs */}
        <div className="flex justify-center mb-12">
          <a
            href={`https://wa.me/527773529395?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-olive-600 hover:bg-olive-700 text-white px-10 py-4 rounded transition-all duration-300 font-sans font-medium shadow-lg hover:shadow-xl"
          >
            {cta}
          </a>
        </div>

        {/* Trust Element */}
        <p className="font-sans text-sm text-stone-300">
          {trust}
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center">
          <svg
            className="w-6 h-6 text-stone-50 animate-bounce"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
