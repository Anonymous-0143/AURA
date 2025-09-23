import Image from 'next/image';
import { FadeIn } from '@/components/fade-in';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ScrollReveal from './scroll-reveal';

export default function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-image');
  
  return (
    <section id="about" className="py-20 sm:py-32 bg-white text-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <FadeIn>
            <div>
              <ScrollReveal
                textClassName="text-4xl md:text-5xl font-bold mb-6"
                size="2xl"
                variant="default"
              >
                About AURA
              </ScrollReveal>
              <p className="text-lg text-gray-700 leading-relaxed">
                At AURA, we believe in the power of minimalism. Our design philosophy is rooted in clean aesthetics, purposeful functionality, and the beauty of simplicity. We specialize in creating digital experiences that are not only visually stunning but also intuitive and impactful. Our mission is to strip away the unnecessary, leaving behind a pure and focused product that resonates with its audience.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay="delay-200">
            <div className="rounded-xl overflow-hidden shadow-2xl">
              {aboutImage && (
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover grayscale"
                  data-ai-hint={aboutImage.imageHint}
                />
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
