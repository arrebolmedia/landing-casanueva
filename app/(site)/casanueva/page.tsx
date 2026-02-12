import type { Metadata } from 'next'
import HeroEditorial from '@/components/casanueva/HeroEditorial'
import SectionManifesto from '@/components/casanueva/SectionManifesto'
import SectionSpacesGallery from '@/components/casanueva/SectionSpacesGallery'
import SectionExperience from '@/components/casanueva/SectionExperience'
import SectionSignature from '@/components/casanueva/SectionSignature'
import SectionTestimonials from '@/components/casanueva/SectionTestimonials'
import SectionDetailsFAQ from '@/components/casanueva/SectionDetailsFAQ'
import SectionContactForm from '@/components/casanueva/SectionContactForm'
import Footer from '@/components/casanueva/Footer'

export const metadata: Metadata = {
  title: 'Casanueva by Las Mañanitas | Bodas con calidez, tradición y lujo',
  description: 'Un espacio donde la arquitectura abraza la naturaleza y cada celebración se siente íntima, cálida y atemporal. Descubre Casanueva, el lugar perfecto para tu boda.',
  openGraph: {
    title: 'Casanueva by Las Mañanitas | Bodas con calidez, tradición y lujo',
    description: 'Un espacio donde la arquitectura abraza la naturaleza y cada celebración se siente íntima, cálida y atemporal.',
    type: 'website',
    locale: 'es_MX',
  },
}

export default function CasanuevaPage() {
  return (
    <main className="min-h-screen">
      <HeroEditorial />
      <SectionManifesto />
      <SectionSpacesGallery />
      <SectionExperience />
      <SectionSignature />
      <SectionTestimonials />
      <SectionDetailsFAQ />
      <SectionContactForm />
      <Footer />
    </main>
  )
}
