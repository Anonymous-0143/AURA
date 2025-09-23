"use client";

import type { Metadata } from 'next';
import { useState, useEffect } from 'react';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import MagicLoader from '@/components/magic-loader';
import { cn } from '@/lib/utils';

// Metadata can't be exported from a client component, but we can keep this here.
// Next.js will hoist it to the server component level.
// export const metadata: Metadata = {
//   title: 'AURA Minimal',
//   description: 'Minimalistic solutions for portfolios, websites, and AI integration.',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000); // Show loader for 3 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap" rel="stylesheet" />
        <title>AURA Minimal</title>
        <meta name="description" content="Minimalistic solutions for portfolios, websites, and AI integration." />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        {loading && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
            <MagicLoader size={250} />
          </div>
        )}
        <div className={cn("transition-opacity duration-500", loading ? "opacity-0" : "opacity-100")}>
          {children}
        </div>
        <Toaster />
      </body>
    </html>
  );
}
