'use client'

import { useRouter } from 'next/navigation';
import Dock, { type DockItemData } from '@/components/dock';
import { Home, Briefcase, Info, Mail, User } from 'lucide-react';

export default function ClientDock() {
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
