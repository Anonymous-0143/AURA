"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { FadeIn } from '@/components/fade-in';
import { SlidingLogoMarquee, type SlidingLogoMarqueeItem } from './sliding-logo-marquee';
import { Github, Twitter, Linkedin } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

const socialLogos: SlidingLogoMarqueeItem[] = [
  {
    id: 'github',
    content: <Github className="h-full w-full" />,
    href: 'https://github.com',
  },
  {
    id: 'twitter',
    content: <Twitter className="h-full w-full" />,
    href: 'https://twitter.com',
  },
  {
    id: 'linkedin',
    content: <Linkedin className="h-full w-full" />,
    href: 'https://linkedin.com',
  },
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
            <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-12">Contact Us</h2>
            <div className="border border-border rounded-xl p-8 md:p-12 mb-12">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder="Name" {...field} className="bg-white text-black placeholder:text-gray-500 border-gray-300 focus:border-black focus:ring-black" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input type="email" placeholder="Email" {...field} className="bg-white text-black placeholder:text-gray-500 border-gray-300 focus:border-black focus:ring-black" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea placeholder="Message" {...field} className="bg-white text-black placeholder:text-gray-500 border-gray-300 focus:border-black focus:ring-black min-h-[150px]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full bg-black text-white border border-white rounded-md hover:bg-white hover:text-black transition-colors duration-300 text-lg py-3"
                  >
                    Submit
                  </Button>
                </form>
              </Form>
            </div>

            <SlidingLogoMarquee items={socialLogos} className="text-white" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
