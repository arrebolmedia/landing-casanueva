"use client"

import { useState } from 'react'
import { useLanguage } from '@/components/LanguageContext'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { language } = useLanguage()

  const content = {
    es: {
      navLinks: [
        { href: '#inicio', label: 'Inicio' },
        { href: '#esencia', label: 'Esencia' },
        { href: '#espacios', label: 'Espacios' },
        { href: '#experiencia', label: 'Experiencia' },
        { href: '#historias', label: 'Historias' },
        { href: '#contacto', label: 'Contacto' },
      ],
      cta: 'Agenda una visita privada',
    },
    en: {
      navLinks: [
        { href: '#inicio', label: 'Home' },
        { href: '#esencia', label: 'Essence' },
        { href: '#espacios', label: 'Spaces' },
        { href: '#experiencia', label: 'Experience' },
        { href: '#historias', label: 'Stories' },
        { href: '#contacto', label: 'Contact' },
      ],
      cta: 'Schedule a private visit',
    },
  }

  const { navLinks, cta } = content[language]

  return (
    <nav className="fixed top-0 w-full bg-stone-50/95 backdrop-blur-sm z-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a href="#inicio" className="font-serif text-2xl text-stone-900">
            Casanueva
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-stone-700 hover:text-stone-900 transition-colors duration-200 font-sans text-sm"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              className="bg-stone-900 text-stone-50 px-6 py-2.5 rounded hover:bg-stone-800 transition-colors duration-200 font-sans text-sm"
            >
              {cta}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-stone-900"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-stone-700 hover:text-stone-900 transition-colors duration-200 font-sans"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              className="block bg-stone-900 text-stone-50 px-6 py-2.5 rounded hover:bg-stone-800 transition-colors duration-200 font-sans text-center"
              onClick={() => setIsOpen(false)}
            >
              {cta}
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
