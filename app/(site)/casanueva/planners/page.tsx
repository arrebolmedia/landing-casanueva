import type { Metadata } from 'next'
import NavbarPlanners from '@/components/casanueva/planners/NavbarPlanners'
import HeroPlanners from '@/components/casanueva/planners/HeroPlanners'
import SectionAlliancePillars from '@/components/casanueva/planners/SectionAlliancePillars'
import SectionSpacesGallery from '@/components/casanueva/planners/SectionSpacesGallery'
import SectionWorkflowTimeline from '@/components/casanueva/planners/SectionWorkflowTimeline'
import SectionSupport from '@/components/casanueva/planners/SectionSupport'
import SectionSignature from '@/components/casanueva/planners/SectionSignature'
import SectionTestimonialsPlanners from '@/components/casanueva/planners/SectionTestimonialsPlanners'
import SectionFAQPlanners from '@/components/casanueva/planners/SectionFAQPlanners'
import SectionPlannerLeadForm from '@/components/casanueva/planners/SectionPlannerLeadForm'
import FooterPlanners from '@/components/casanueva/planners/FooterPlanners'

export const metadata: Metadata = {
  title: 'Casanueva by Las Mañanitas | Alianza para Wedding Planners',
  description: 'Un venue con operación confiable, estética editorial y hospitalidad madura. Espacios que protegen tu firma y elevan cada celebración que diseñas.',
  openGraph: {
    title: 'Casanueva by Las Mañanitas | Alianza para Wedding Planners',
    description: 'Un venue con operación confiable, estética editorial y hospitalidad madura. Espacios que protegen tu firma y elevan cada celebración que diseñas.',
    type: 'website',
  },
}

export default function PlannersPage() {
  return (
    <main className="min-h-screen">
      <NavbarPlanners />
      <HeroPlanners />
      <SectionAlliancePillars />
      <SectionSpacesGallery />
      <SectionWorkflowTimeline />
      <SectionSupport />
      <SectionSignature />
      <SectionTestimonialsPlanners />
      <SectionFAQPlanners />
      <SectionPlannerLeadForm />
      <FooterPlanners />
    </main>
  )
}
