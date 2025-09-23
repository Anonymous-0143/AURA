"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Linkedin, Instagram, Facebook } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { FadeIn } from '@/components/fade-in';
import ScrollReveal from './scroll-reveal';
import { cn } from '@/lib/utils';
import SlidingLogoMarquee from './sliding-logo-marquee';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

const socialLinks = [
  { id: 'linkedin', href: 'https://linkedin.com', content: <Linkedin /> },
  { id: 'instagram', href: 'https://instagram.com', content: <Instagram /> },
  { id: 'facebook', href: 'https://facebook.com', content: <Facebook /> },
];


export default function ContactSection() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    // Here you would typically send the form data to a server
    console.log(values);
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. We'll get back to you soon.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-20 sm:py-32 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-2xl mx-auto">
            <ScrollReveal
              textClassName="text-4xl md:text-5xl font-bold text-center text-white mb-12"
              align="center"
              size="2xl"
            >
              Contact Us
            </ScrollReveal>
            <div className="bg-white/5 rounded-xl p-8 md:p-12 mb-12 border border-border backdrop-blur-sm">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="relative">
                        <FormControl>
                          <Input 
                            placeholder=" " 
                            {...field} 
                            className="peer bg-transparent border-0 border-b-2 border-gray-600 rounded-none px-0 text-white placeholder-transparent focus:border-white focus:ring-0 focus-visible:ring-0" 
                          />
                        </FormControl>
                        <FormLabel className={cn(
                          "absolute left-0 -top-3.5 text-gray-400 text-sm transition-all",
                          "peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2",
                          "peer-focus:-top-3.5 peer-focus:text-white peer-focus:text-sm"
                        )}>Name</FormLabel>
                        <FormMessage className="absolute -bottom-6" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="relative">
                        <FormControl>
                          <Input 
                            type="email" 
                            placeholder=" " 
                            {...field} 
                            className="peer bg-transparent border-0 border-b-2 border-gray-600 rounded-none px-0 text-white placeholder-transparent focus:border-white focus:ring-0 focus-visible:ring-0" 
                          />
                        </FormControl>
                         <FormLabel className={cn(
                          "absolute left-0 -top-3.5 text-gray-400 text-sm transition-all",
                          "peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2",
                          "peer-focus:-top-3.5 peer-focus:text-white peer-focus:text-sm"
                        )}>Email</FormLabel>
                        <FormMessage className="absolute -bottom-6" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem className="relative">
                        <FormControl>
                          <Textarea 
                            placeholder=" " 
                            {...field} 
                            className="peer bg-transparent border-0 border-b-2 border-gray-600 rounded-none px-0 text-white placeholder-transparent focus:border-white focus:ring-0 focus-visible:ring-0 min-h-[100px]" 
                          />
                        </FormControl>
                        <FormLabel className={cn(
                          "absolute left-0 -top-3.5 text-gray-400 text-sm transition-all",
                          "peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2",
                          "peer-focus:-top-3.5 peer-focus:text-white peer-focus:text-sm"
                        )}>Message</FormLabel>
                        <FormMessage className="absolute -bottom-6" />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full bg-white text-black border border-transparent rounded-md hover:bg-transparent hover:text-white hover:border-white transition-colors duration-300 text-lg py-3 mt-6"
                  >
                    Submit
                  </Button>
                </form>
              </Form>
            </div>
            <div className="mt-12">
                <SlidingLogoMarquee 
                  items={socialLinks} 
                  speed={20} 
                  gap="2rem"
                  scale={1.2}
                  showControls={false} 
                />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
