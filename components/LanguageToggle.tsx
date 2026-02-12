"use client"

import { useLanguage } from './LanguageContext'

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  const isSpanish = language === 'es'

  return (
    <div className="flex items-center gap-2 font-sans text-xs tracking-[0.2em] text-stone-200">
      <button
        type="button"
        onClick={() => setLanguage('es')}
        aria-pressed={isSpanish}
        className={`transition-colors ${
          isSpanish ? 'text-stone-100' : 'text-stone-300 hover:text-stone-100'
        }`}
      >
        ES
      </button>
      <span className="text-stone-400">|</span>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={!isSpanish}
        className={`transition-colors ${
          !isSpanish ? 'text-stone-100' : 'text-stone-300 hover:text-stone-100'
        }`}
      >
        EN
      </button>
    </div>
  )
}
