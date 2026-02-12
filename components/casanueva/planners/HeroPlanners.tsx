"use client"

import { useLanguage } from '@/components/LanguageContext'

export default function HeroPlanners() {
  const { language } = useLanguage()

  const content = {
    es: {
      micro: 'Hospitalidad Las Mañanitas • Operación madura • Estética editorial',
      title: 'Un venue a la altura de tu firma.',
      subtitle:
        'Casanueva by Las Mañanitas ofrece una experiencia cálida, tradicional y lujosa, con operación confiable y espacios editoriales.',
      primaryCta: 'Agendar visita',
      secondaryCta: 'Solicitar kit',
    },
    en: {
      micro: 'Las Mañanitas hospitality • Mature operations • Editorial aesthetics',
      title: 'A venue worthy of your signature.',
      subtitle:
        'Casanueva by Las Mañanitas offers a warm, traditional, and luxurious experience, with reliable operations and editorial spaces.',
      primaryCta: 'Schedule visit',
      secondaryCta: 'Request kit',
    },
  }

  const { micro, title, subtitle, primaryCta, secondaryCta } = content[language]

  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster="/images/casanueva/hero-poster.jpg"
        >
          <source src="/videos/Editorial_Wedding_Video_compressed.mp4" type="video/mp4" />
        </video>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-stone-900/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center text-stone-50">
        {/* Microcredencial */}
        <div className="mb-6 font-sans text-sm text-stone-200 tracking-wide">
          {micro}
        </div>

        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6 text-balance">
          {title}
        </h1>
        
        <p className="font-sans text-lg md:text-xl lg:text-2xl mb-12 text-stone-200 max-w-3xl mx-auto text-balance">
          {subtitle}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contacto"
            className="bg-stone-900 hover:bg-stone-800 text-white px-10 py-4 rounded transition-all duration-300 font-sans font-medium shadow-lg hover:shadow-xl"
          >
            {primaryCta}
          </a>
          <a
            href="#contacto"
            className="border-2 border-stone-50 hover:bg-stone-50 hover:text-stone-900 text-stone-50 px-10 py-4 rounded transition-all duration-300 font-sans font-medium"
          >
            {secondaryCta}
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a href="#propuesta" className="block animate-bounce">
          <svg className="w-6 h-6 text-stone-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  )
}
