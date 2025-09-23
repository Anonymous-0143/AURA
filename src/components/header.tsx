"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { User } from 'lucide-react';
import SparkleNavbar from './sparkle-navbar';
import { useRouter } from 'next/navigation';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push(href);
    }
  };

  return (
    <header
      className={cn(
        'sticky top-0 left-0 right-0 z-50 transition-colors duration-300',
        hasScrolled ? 'bg-black shadow-md' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="text-2xl font-bold text-white tracking-wider">
            AURA
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <SparkleNavbar
              items={NAV_LINKS.map(link => link.label)}
              onItemClick={(index) => handleNavClick(NAV_LINKS[index].href)}
            />
             <Link href="/profile" className="text-white hover:text-muted-foreground transition-colors">
              <User />
            </Link>
          </div>
          {/* A placeholder for a potential mobile menu trigger can be added here */}
          <div className="md:hidden w-16">
          </div>
        </div>
      </div>
    </header>
  );
}
