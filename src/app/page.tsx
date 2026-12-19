import { FaqSection } from '@/components/home/faq-section';
import { GalleryStrip } from '@/components/home/gallery-strip';
import { Hero } from '@/components/home/hero';
import { InstructorSection } from '@/components/home/instructor-section';
import { OffersSection } from '@/components/home/offers-section';
import { ReviewsSection } from '@/components/home/reviews-section';
import { StepsSection } from '@/components/home/steps-section';
import { JsonLd } from '@/components/layout/structured-data';
import { FinalCta } from '@/components/sections/final-cta';
import { questions } from '@/content/faq';
import { faqPage } from '@/lib/structured-data';

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqPage(questions)} />
      <Hero />
      <OffersSection />
      <StepsSection />
      <InstructorSection />
      <ReviewsSection />
      <FaqSection />
      <GalleryStrip />
      <FinalCta />
    </>
  );
}
