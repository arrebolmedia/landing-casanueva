"use client"

import { useLanguage } from '@/components/LanguageContext'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { language } = useLanguage()
  const rights =
    language === 'es'
      ? 'Todos los derechos reservados.'
      : 'All rights reserved.'

  return (
    <footer className="bg-stone-900 text-stone-300 py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          <p className="font-sans text-sm">
            &copy; {currentYear} Casanueva by Las Mañanitas. {rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
