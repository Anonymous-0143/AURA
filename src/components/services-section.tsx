import { Briefcase, Globe, BrainCircuit } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { FadeIn } from '@/components/fade-in';
import ScrollReveal from './scroll-reveal';
import { InteractiveCard } from './interactive-card';

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
};

const services: Service[] = [
  {
    icon: Briefcase,
    title: 'Portfolio Building',
    description: 'Crafting stunning, minimalist portfolios that showcase your best work and tell your unique story.',
    color: '#3b82f6',
  },
  {
    icon: Globe,
    title: 'Website Building',
    description: 'Developing clean, modern, and fully responsive websites that provide an exceptional user experience.',
    color: '#10b981',
  },
  {
    icon: BrainCircuit,
    title: 'AI Integration',
    description: 'Seamlessly integrating cutting-edge AI features to elevate your digital products and services.',
    color: '#8b5cf6',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-32 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
        <ScrollReveal
            textClassName="text-4xl md:text-5xl font-bold text-center text-white mb-12"
            align="center"
            size="2xl"
          >
            Services
          </ScrollReveal>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 place-items-center">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={`delay-${index * 200}`}>
              <ServiceCard service={service} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <InteractiveCard InteractiveColor={service.color} borderRadius="24px" tailwindBgClass="bg-black/80 backdrop-blur-md">
      <div className="h-full flex flex-col items-center text-center p-8">
        <div className="p-4 bg-accent rounded-full mb-4 border border-border">
          <Icon className="h-8 w-8 text-white" />
        </div>
        <h3 className="text-white text-2xl font-bold">{service.title}</h3>
        <p className="text-muted-foreground mt-2">{service.description}</p>
      </div>
    </InteractiveCard>
  );
}
