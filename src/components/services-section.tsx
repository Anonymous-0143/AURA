import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Globe, BrainCircuit } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { FadeIn } from '@/components/fade-in';
import ScrollReveal from './scroll-reveal';

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: Briefcase,
    title: 'Portfolio Building',
    description: 'Crafting stunning, minimalist portfolios that showcase your best work and tell your unique story.',
  },
  {
    icon: Globe,
    title: 'Website Building',
    description: 'Developing clean, modern, and fully responsive websites that provide an exceptional user experience.',
  },
  {
    icon: BrainCircuit,
    title: 'AI Integration',
    description: 'Seamlessly integrating cutting-edge AI features to elevate your digital products and services.',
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
    <Card className="bg-black border border-border rounded-xl h-full transition-all duration-300 ease-in-out hover:scale-105 hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
      <CardHeader className="items-center text-center pt-8">
        <div className="p-4 bg-accent rounded-full mb-4 border border-border">
           <Icon className="h-8 w-8 text-white" />
        </div>
        <CardTitle className="text-white text-2xl">{service.title}</CardTitle>
      </CardHeader>
      <CardContent className="text-center pb-8">
        <p className="text-muted-foreground">{service.description}</p>
      </CardContent>
    </Card>
  );
}
