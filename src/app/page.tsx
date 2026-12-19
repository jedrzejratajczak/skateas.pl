import { AboutSchoolSection } from '@/components/home/about-school-section';
import { AboutTeacherSection } from '@/components/home/about-teacher-section';
import { CommentsSection } from '@/components/home/comments-section';
import { FaqSection } from '@/components/home/faq-section';
import { GalleryTeaser } from '@/components/home/gallery-teaser';
import { OffersSection } from '@/components/home/offers-section';
import { WelcomeSection } from '@/components/home/welcome-section';
import { ContactSection } from '@/components/sections/contact-section';

export default function HomePage() {
  return (
    <>
      <WelcomeSection />
      <AboutSchoolSection />
      <OffersSection />
      <AboutTeacherSection />
      <CommentsSection />
      <FaqSection />
      <ContactSection />
      <GalleryTeaser />
    </>
  );
}
