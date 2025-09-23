import Header from '@/components/header';
import HeroSection from '@/components/hero-section';
import ServicesSection from '@/components/services-section';
import AboutSection from '@/components/about-section';
import ContactSection from '@/components/contact-section';
import Footer from '@/components/footer';
import ThreeDCarousel from '@/components/three-d-carousel';
import { CAROUSEL_ITEMS } from '@/lib/carousel-data';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <ThreeDCarousel items={CAROUSEL_ITEMS} />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
