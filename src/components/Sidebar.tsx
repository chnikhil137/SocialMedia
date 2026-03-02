"use client";

import Link from 'next/link';
import { Home, LineChart, Users, DollarSign, Calendar, Settings, Instagram } from 'lucide-react';
import { usePathname } from 'next/navigation';

const navigation = [
    { name: 'Overview', href: '/dashboard', icon: Home },
    { name: 'Content', href: '/dashboard/content', icon: Instagram },
    { name: 'Growth', href: '/dashboard/growth', icon: LineChart },
    { name: 'Audience', href: '/dashboard/audience', icon: Users },
    { name: 'Revenue', href: '/dashboard/revenue', icon: DollarSign },
    { name: 'Consistency', href: '/dashboard/consistency', icon: Calendar },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-full w-64 flex-col bg-slate-900 border-r border-slate-800">
            <div className="flex h-16 shrink-0 items-center px-6">
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                    CreatorScope
                </span>
            </div>
            <div className="flex flex-1 flex-col overflow-y-auto">
                <nav className="flex-1 space-y-1 px-4 py-4">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`
                  group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors
                  ${isActive
                                        ? 'bg-purple-600/10 text-purple-400'
                                        : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                                    }
                `}
                            >
                                <item.icon
                                    className={`mr-3 h-5 w-5 shrink-0 transition-colors
                    ${isActive ? 'text-purple-400' : 'text-slate-500 group-hover:text-slate-300'}`}
                                    aria-hidden="true"
                                />
                                {item.name}
                            </Link>
                        )
                    })}
                </nav>
            </div>
        </div>
    );
}
