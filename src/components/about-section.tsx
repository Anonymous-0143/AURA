import Image from 'next/image';
import { FadeIn } from '@/components/fade-in';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ScrollReveal from './scroll-reveal';
import { GlowingCards, GlowingCard } from './glowing-cards';
import { Zap, Gem, Target, Eye, Palette, Lightbulb } from 'lucide-react';

const qualities = [
  {
    icon: Gem,
    title: 'Minimalism',
    description: 'We believe less is more. Our designs are clean, uncluttered, and focused on what truly matters.',
    glowColor: '#FFFFFF',
  },
  {
    icon: Zap,
    title: 'Functionality',
    description: 'Beauty is nothing without purpose. We build intuitive, user-friendly experiences that work flawlessly.',
    glowColor: '#FFFFFF',
  },
  {
    icon: Target,
    title: 'Impact',
    description: 'Our goal is to create digital products that leave a lasting impression and achieve tangible results.',
    glowColor: '#FFFFFF',
  },
  {
    icon: Eye,
    title: 'Clarity',
    description: 'We prioritize clear communication and transparent processes, ensuring you\'re always in the loop.',
    glowColor: '#FFFFFF',
  },
  {
    icon: Palette,
    title: 'Elegance',
    description: 'Our designs are not just functional, but also aesthetically pleasing, creating a delightful user experience.',
    glowColor: '#FFFFFF',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We constantly explore new technologies and ideas to bring fresh and innovative solutions to your projects.',
    glowColor: '#FFFFFF',
  },
];


export default function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-image');
  
  return (
    <section id="about" className="py-20 sm:py-32 bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <FadeIn>
            <div>
              <ScrollReveal
                textClassName="text-4xl md:text-5xl font-bold mb-6"
                size="2xl"
              >
                About AURA
              </ScrollReveal>
              <p className="text-lg text-muted-foreground leading-relaxed">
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

        <div className="mt-20 sm:mt-32">
          <FadeIn>
            <ScrollReveal
              textClassName="text-4xl md:text-5xl font-bold text-center mb-12"
              align="center"
              size="2xl"
            >
              Our Qualities
            </ScrollReveal>
          </FadeIn>
          <GlowingCards 
            className="w-full"
            backgroundColor="transparent"
            enableHover={true}
            responsive={true}
            gap="1.5rem"
          >
            {qualities.map((quality) => {
              const Icon = quality.icon;
              return (
                <GlowingCard key={quality.title} glowColor={quality.glowColor} className="bg-card text-card-foreground border-border">
                  <div className="flex flex-col items-center text-center">
                    <Icon className="h-10 w-10 mb-4 text-white" />
                    <h3 className="text-2xl font-bold mb-2">{quality.title}</h3>
                    <p className="text-gray-400">{quality.description}</p>
                  </div>
                </GlowingCard>
              );
            })}
          </GlowingCards>
        </div>
      </div>
    </section>
  );
}
