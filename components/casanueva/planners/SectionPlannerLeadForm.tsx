"use client"

import { useState, FormEvent } from 'react'
import { useLanguage } from '@/components/LanguageContext'

export default function SectionPlannerLeadForm() {
  const { language } = useLanguage()
  const [formData, setFormData] = useState({
    nombre: '',
    agencia: '',
    email: '',
    telefono: '',
    ciudad: '',
    eventosAnio: '',
    tipoBodas: [] as string[],
    fechasTentativas: '',
    mensaje: ''
  })
  const [formStatus, setFormStatus] = useState<'idle' | 'sent'>('idle')

  const content = {
    es: {
      successTitle: 'Solicitud enviada',
      successBody: 'Nos pondremos en contacto contigo muy pronto para coordinar tu visita.',
      title: 'Agendar visita para planners',
      subtitle: 'Completa el formulario y coordinamos un recorrido personalizado.',
      labels: {
        nombre: 'Nombre completo *',
        agencia: 'Agencia / Marca *',
        email: 'Email *',
        telefono: 'Teléfono *',
        ciudad: 'Ciudad *',
        eventosAnio: 'Número de eventos al año *',
        tipoBodas: 'Tipo de bodas que manejan',
        fechasTentativas: 'Fechas tentativas / Temporada',
        mensaje: 'Mensaje',
      },
      placeholders: {
        fechasTentativas: 'Ej: Primavera 2026, Julio 2026',
        mensaje: 'Cuéntanos sobre tu proyecto o dudas específicas',
      },
      eventosOptions: [
        { value: '', label: 'Selecciona una opción' },
        { value: '1-5', label: '1-5 eventos' },
        { value: '6-10', label: '6-10 eventos' },
        { value: '11-20', label: '11-20 eventos' },
        { value: '20+', label: 'Más de 20 eventos' },
      ],
      weddingTypes: [
        { id: 'intimate', label: 'Íntimas (hasta 50)' },
        { id: 'medium', label: 'Medianas (50-150)' },
        { id: 'large', label: 'Grandes (150+)' },
        { id: 'destination', label: 'Destino' },
        { id: 'editorial', label: 'Editorial' },
        { id: 'traditional', label: 'Tradicional' },
      ],
      primaryCta: 'Agendar visita',
      secondaryCta: 'Solicitar kit',
    },
    en: {
      successTitle: 'Request sent',
      successBody: 'We will contact you very soon to coordinate your visit.',
      title: 'Schedule a visit for planners',
      subtitle: 'Complete the form and we will coordinate a personalized tour.',
      labels: {
        nombre: 'Full name *',
        agencia: 'Agency / Brand *',
        email: 'Email *',
        telefono: 'Phone *',
        ciudad: 'City *',
        eventosAnio: 'Events per year *',
        tipoBodas: 'Types of weddings you handle',
        fechasTentativas: 'Tentative dates / Season',
        mensaje: 'Message',
      },
      placeholders: {
        fechasTentativas: 'Example: Spring 2026, July 2026',
        mensaje: 'Tell us about your project or specific questions',
      },
      eventosOptions: [
        { value: '', label: 'Select an option' },
        { value: '1-5', label: '1-5 events' },
        { value: '6-10', label: '6-10 events' },
        { value: '11-20', label: '11-20 events' },
        { value: '20+', label: 'More than 20 events' },
      ],
      weddingTypes: [
        { id: 'intimate', label: 'Intimate (up to 50)' },
        { id: 'medium', label: 'Mid-size (50-150)' },
        { id: 'large', label: 'Large (150+)' },
        { id: 'destination', label: 'Destination' },
        { id: 'editorial', label: 'Editorial' },
        { id: 'traditional', label: 'Traditional' },
      ],
      primaryCta: 'Schedule visit',
      secondaryCta: 'Request kit',
    },
  }

  const {
    successTitle,
    successBody,
    title,
    subtitle,
    labels,
    placeholders,
    eventosOptions,
    weddingTypes,
    primaryCta,
    secondaryCta,
  } = content[language]

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormStatus('sent')
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        nombre: '',
        agencia: '',
        email: '',
        telefono: '',
        ciudad: '',
        eventosAnio: '',
        tipoBodas: [],
        fechasTentativas: '',
        mensaje: ''
      })
      setFormStatus('idle')
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      tipoBodas: prev.tipoBodas.includes(value)
        ? prev.tipoBodas.filter(v => v !== value)
        : [...prev.tipoBodas, value]
    }))
  }

  if (formStatus === 'sent') {
    return (
      <section id="contacto" className="py-24 md:py-32 bg-gradient-to-br from-stone-100 to-stone-50">
        <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
          <div className="bg-white rounded-lg p-12 border border-stone-200">
            <svg
              className="w-16 h-16 text-stone-900 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <h3 className="font-serif text-3xl text-stone-900 mb-4">
              {successTitle}
            </h3>
            <p className="font-sans text-stone-600">
              {successBody}
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contacto" className="py-24 md:py-32 bg-gradient-to-br from-stone-100 to-stone-50">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 mb-6">
            {title}
          </h2>
          <p className="font-sans text-lg md:text-xl text-stone-600">
            {subtitle}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg p-8 md:p-12 border border-stone-200 space-y-6">
          {/* Nombre Completo */}
          <div>
            <label htmlFor="nombre" className="block font-sans text-sm font-medium text-stone-900 mb-2">
              {labels.nombre}
            </label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              required
              value={formData.nombre}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition"
            />
          </div>

          {/* Agencia/Marca */}
          <div>
            <label htmlFor="agencia" className="block font-sans text-sm font-medium text-stone-900 mb-2">
              {labels.agencia}
            </label>
            <input
              type="text"
              id="agencia"
              name="agencia"
              required
              value={formData.agencia}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition"
            />
          </div>

          {/* Email y Teléfono */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="email" className="block font-sans text-sm font-medium text-stone-900 mb-2">
                {labels.email}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition"
              />
            </div>
            <div>
              <label htmlFor="telefono" className="block font-sans text-sm font-medium text-stone-900 mb-2">
                {labels.telefono}
              </label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                required
                value={formData.telefono}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition"
              />
            </div>
          </div>

          {/* Ciudad */}
          <div>
            <label htmlFor="ciudad" className="block font-sans text-sm font-medium text-stone-900 mb-2">
              {labels.ciudad}
            </label>
            <input
              type="text"
              id="ciudad"
              name="ciudad"
              required
              value={formData.ciudad}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition"
            />
          </div>

          {/* Número de eventos al año */}
          <div>
            <label htmlFor="eventosAnio" className="block font-sans text-sm font-medium text-stone-900 mb-2">
              {labels.eventosAnio}
            </label>
            <select
              id="eventosAnio"
              name="eventosAnio"
              required
              value={formData.eventosAnio}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition"
            >
              {eventosOptions.map((option) => (
                <option key={option.value || 'placeholder'} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Tipo de bodas */}
          <div>
            <label className="block font-sans text-sm font-medium text-stone-900 mb-3">
              {labels.tipoBodas}
            </label>
            <div className="space-y-2">
              {weddingTypes.map((tipo) => (
                <label key={tipo.id} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.tipoBodas.includes(tipo.id)}
                    onChange={() => handleCheckboxChange(tipo.id)}
                    className="w-4 h-4 text-stone-900 border-stone-300 rounded focus:ring-stone-900"
                  />
                  <span className="font-sans text-sm text-stone-700">{tipo.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Fechas tentativas */}
          <div>
            <label htmlFor="fechasTentativas" className="block font-sans text-sm font-medium text-stone-900 mb-2">
              {labels.fechasTentativas}
            </label>
            <input
              type="text"
              id="fechasTentativas"
              name="fechasTentativas"
              value={formData.fechasTentativas}
              onChange={handleChange}
              placeholder={placeholders.fechasTentativas}
              className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition"
            />
          </div>

          {/* Mensaje */}
          <div>
            <label htmlFor="mensaje" className="block font-sans text-sm font-medium text-stone-900 mb-2">
              {labels.mensaje}
            </label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows={4}
              value={formData.mensaje}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-900 focus:border-transparent outline-none transition resize-none"
              placeholder={placeholders.mensaje}
            />
          </div>

          {/* Submit Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-stone-900 hover:bg-stone-800 text-white px-8 py-4 rounded transition-all duration-300 font-sans font-medium"
            >
              {primaryCta}
            </button>
            <button
              type="button"
              onClick={() => console.log('Kit solicitado')}
              className="flex-1 border-2 border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white px-8 py-4 rounded transition-all duration-300 font-sans font-medium"
            >
              {secondaryCta}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
