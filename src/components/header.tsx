"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import SparkleNavbar from './sparkle-navbar';
import { useRouter } from 'next/navigation';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { User } from 'lucide-react';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#three-d-carousel', label: 'Our Work' },
  { href: '#about', label: 'About Us' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [randomSeed, setRandomSeed] = useState('');
  const router = useRouter();

  useEffect(() => {
    setRandomSeed(Math.random().toString(36).substring(7));

    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (index: number) => {
    const href = NAV_LINKS[index].href;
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
              onItemClick={handleNavClick}
            />
             <div className="text-white hover:text-muted-foreground transition-colors cursor-default">
                <Avatar>
                  <AvatarImage src={`https://robohash.org/${randomSeed}.png`} />
                  <AvatarFallback>
                    <User />
                  </AvatarFallback>
                </Avatar>
            </div>
          </div>
          {/* A placeholder for a potential mobile menu trigger can be added here */}
          <div className="md:hidden flex items-center">
            <div className="text-white hover:text-muted-foreground transition-colors cursor-default">
              <Avatar>
                <AvatarImage src={`https://robohash.org/${randomSeed}.png`} />
                <AvatarFallback>
                  <User />
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
