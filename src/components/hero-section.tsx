import { Button } from '@/components/ui/button';
import { FadeIn } from '@/components/fade-in';
import { GridBackground } from './background-effects';
import ScrollReveal from './scroll-reveal';

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center text-center bg-black overflow-hidden">
      <GridBackground className="absolute inset-0 h-full w-full" />
      <div className="relative z-10 px-4">
        <FadeIn>
          <ScrollReveal
            textClassName="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter"
            size="2xl"
            align="center"
          >
            Build. Innovate. Integrate.
          </ScrollReveal>
        </FadeIn>
        <FadeIn delay="delay-300">
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground">
            Minimalistic solutions for portfolios, websites, and AI integration.
          </p>
        </FadeIn>
        <FadeIn delay="delay-500">
          <a href="#services">
            <Button
              variant="outline"
              size="lg"
              className="mt-8 bg-transparent border-white text-white hover:bg-white hover:text-black transition-all duration-300 rounded-md px-8 py-3 text-lg"
            >
              Get Started
            </Button>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
