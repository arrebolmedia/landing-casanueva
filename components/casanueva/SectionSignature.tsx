"use client"

import type { SyntheticEvent } from 'react'
import { useLanguage } from '@/components/LanguageContext'

const LOOP_WINDOW_SECONDS = 10

export default function SectionSignature() {
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'El sello de Las Mañanitas',
      paragraphs: [
        'Casanueva pertenece a Las Mañanitas, una historia viva de más de 70 años donde la hospitalidad se entiende como detalle, cuidado y permanencia.',
        'La misma atención al detalle, la misma pasión por el servicio genuino, la misma gastronomía de autor que ha convertido a Las Mañanitas en referente de excelencia.',
        'Aquí, esa herencia se expresa en un entorno distinto: más íntimo, más natural, más sereno. Pero con la misma promesa de cuidado y distinción.',
      ],
      quote: 'Un legado de hospitalidad que ahora abraza tus celebraciones más importantes.',
      cta: 'Solicitar información',
    },
    en: {
      title: 'The Las Mañanitas signature',
      paragraphs: [
        'Casanueva belongs to Las Mañanitas, a living story of more than 70 years where hospitality is understood as detail, care, and permanence.',
        'The same attention to detail, the same passion for genuine service, the same signature cuisine that has made Las Mañanitas a benchmark of excellence.',
        'Here, that heritage is expressed in a different setting: more intimate, more natural, more serene. But with the same promise of care and distinction.',
      ],
      quote: 'A legacy of hospitality that now embraces your most important celebrations.',
      cta: 'Request information',
    },
  }

  const { title, paragraphs, quote, cta } = content[language]
  const whatsappNumber = '527773529395'
  const whatsappMessage = encodeURIComponent(
    language === 'es'
      ? 'Hola, visité el sitio web de Casanueva by Las Mañanitas y me gustaría recibir más información.'
      : "Hello, I visited the Casanueva by Las Mañanitas website and I'd love to receive more information."
  )
  const handleLoadedMetadata = (event: SyntheticEvent<HTMLVideoElement>) => {
    const video = event.currentTarget
    const startTime = Math.max(0, video.duration - LOOP_WINDOW_SECONDS)

    video.currentTime = startTime
  }

  const handleTimeUpdate = (event: SyntheticEvent<HTMLVideoElement>) => {
    const video = event.currentTarget
    const startTime = Math.max(0, video.duration - LOOP_WINDOW_SECONDS)

    if (video.currentTime >= video.duration - 0.05) {
      video.currentTime = startTime
    }
  }

  return (
    <section id="respaldo" className="relative overflow-hidden py-24 lg:py-32 bg-stone-900 text-stone-50">
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover grayscale"
          src="/videos/Editorial_Wedding_Video_compressed.mp4"
          autoPlay
          muted
          playsInline
          preload="metadata"
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
        />
        <div className="absolute inset-0 bg-stone-900/70" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center space-y-8">
          <h2 className="font-serif text-4xl lg:text-5xl mb-6">
            {title}
          </h2>
          
          <div className="space-y-6 text-lg text-stone-300 font-sans leading-relaxed max-w-3xl mx-auto">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <p className="text-xl font-serif italic text-stone-200 pt-4">
              {quote}
            </p>
          </div>

          {/* CTA */}
          <div className="pt-8">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-olive-600 hover:bg-olive-700 text-white px-8 py-3 rounded transition-all duration-300 font-sans font-medium"
            >
              {cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
