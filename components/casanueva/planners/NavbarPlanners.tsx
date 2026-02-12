"use client"

import { useState, useEffect } from 'react'
import { useLanguage } from '@/components/LanguageContext'

export default function NavbarPlanners() {
  const [scrolled, setScrolled] = useState(false)
  const { language } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const content = {
    es: {
      links: [
        { href: '#propuesta', label: 'Propuesta' },
        { href: '#espacios', label: 'Espacios' },
        { href: '#workflow', label: 'Workflow' },
        { href: '#respaldo', label: 'Respaldo' },
        { href: '#contacto', label: 'Contacto' },
      ],
      cta: 'Agendar visita',
    },
    en: {
      links: [
        { href: '#propuesta', label: 'Approach' },
        { href: '#espacios', label: 'Spaces' },
        { href: '#workflow', label: 'Workflow' },
        { href: '#respaldo', label: 'Support' },
        { href: '#contacto', label: 'Contact' },
      ],
      cta: 'Schedule visit',
    },
  }

  const { links, cta } = content[language]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-stone-50/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand */}
          <a href="#inicio" className="font-serif text-xl md:text-2xl text-stone-900">
            Casanueva
          </a>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-sm text-stone-700 hover:text-stone-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
            
            {/* CTA Button */}
            <a
              href="#contacto"
              className="bg-stone-900 hover:bg-stone-800 text-stone-50 px-6 py-2.5 rounded transition-all duration-300 font-sans text-sm font-medium"
            >
              {cta}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-stone-900">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}
