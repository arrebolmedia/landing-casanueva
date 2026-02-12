"use client"

import { useLanguage } from '@/components/LanguageContext'

export default function FooterPlanners() {
  const { language } = useLanguage()
  const content = {
    es: {
      description:
        'Un venue con operación confiable, estética editorial y hospitalidad madura. Espacios que protegen tu firma y elevan cada celebración que diseñas.',
      contactTitle: 'Contacto',
      linksTitle: 'Enlaces',
      links: [
        { href: '#propuesta', label: 'Propuesta' },
        { href: '#espacios', label: 'Espacios' },
        { href: '#workflow', label: 'Workflow' },
        { href: '#contacto', label: 'Contacto' },
      ],
      rights: 'Todos los derechos reservados.',
      privacy: 'Aviso de Privacidad',
      location: 'Ubicación',
    },
    en: {
      description:
        'A venue with reliable operations, editorial aesthetics, and mature hospitality. Spaces that protect your signature and elevate every celebration you design.',
      contactTitle: 'Contact',
      linksTitle: 'Links',
      links: [
        { href: '#propuesta', label: 'Approach' },
        { href: '#espacios', label: 'Spaces' },
        { href: '#workflow', label: 'Workflow' },
        { href: '#contacto', label: 'Contact' },
      ],
      rights: 'All rights reserved.',
      privacy: 'Privacy Notice',
      location: 'Location',
    },
  }

  const { description, contactTitle, linksTitle, links, rights, privacy, location } =
    content[language]
  return (
    <footer className="bg-stone-900 text-stone-300 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-serif text-2xl text-stone-50 mb-4">
              Casanueva by Las Mañanitas
            </h3>
            <p className="font-sans text-sm text-stone-400 leading-relaxed max-w-md">
              {description}
            </p>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-sans font-medium text-stone-50 mb-4">{contactTitle}</h4>
            <ul className="space-y-2 font-sans text-sm">
              <li>
                <a href="tel:+527773529395" className="hover:text-stone-50 transition-colors">
                  +52 (777) 352-9395
                </a>
              </li>
              <li>
                <a href="mailto:callcenter@lasmananitas.com.mx" className="hover:text-stone-50 transition-colors">
                  callcenter@lasmananitas.com.mx
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="https://instagram.com/casanuevacuer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-stone-50 transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          {/* Enlaces */}
          <div>
            <h4 className="font-sans font-medium text-stone-50 mb-4">{linksTitle}</h4>
            <ul className="space-y-2 font-sans text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-stone-50 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-sm text-stone-500">
            © {new Date().getFullYear()} Casanueva by Las Mañanitas. {rights}
          </p>
          <div className="flex gap-6 font-sans text-sm text-stone-500">
            <a href="#" className="hover:text-stone-300 transition-colors">
              {privacy}
            </a>
            <a href="#" className="hover:text-stone-300 transition-colors">
              {location}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
