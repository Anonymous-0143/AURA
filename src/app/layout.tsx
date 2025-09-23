import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import Dock, { type DockItemData } from '@/components/dock';
import { Home, Briefcase, Info, Mail, User } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const metadata: Metadata = {
  title: 'AURA Minimal',
  description: 'Minimalistic solutions for portfolios, websites, and AI integration.',
};

const ClientDock = () => {
    'use client'
    const router = useRouter();

    const handleScroll = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }

    const dockItems: DockItemData[] = [
        {
            icon: <Home />,
            label: "Home",
            onClick: () => handleScroll('home'),
        },
        {
            icon: <Briefcase />,
            label: "Services",
            onClick: () => handleScroll('services'),
        },
        {
            icon: <Info />,
            label: "About",
            onClick: () => handleScroll('about'),
        },
        {
            icon: <Mail />,
            label: "Contact",
            onClick: () => handleScroll('contact'),
        },
        {
            icon: <User />,
            label: "Profile",
            onClick: () => router.push('/profile'),
        }
    ];

    return <Dock items={dockItems} />;
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        {children}
        <ClientDock />
        <Toaster />
      </body>
    </html>
  );
}
