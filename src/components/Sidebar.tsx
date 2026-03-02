"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Instagram, Facebook } from 'lucide-react';

const links = [
    { name: '首頁', href: '/' },
    { name: '茶道知識', href: '/pedia' },
    { name: '關於我們', href: '/about' },
    { name: '茶具 / 古美術', href: 'https://shopee.tw/ostenlicht', external: true },
    { name: '部落格', href: 'https://sadotw.blogspot.com/', external: true },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-[200px] flex-shrink-0 h-screen bg-[#BFB9B9] flex flex-col justify-between sticky top-0 left-0 hidden md:flex">
            <div className="pt-[104px]">
                <nav className="flex flex-col">
                    {links.map((link) => {
                        const isActive = pathname === link.href && !link.external;
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                target={link.external ? '_blank' : undefined}
                                rel={link.external ? 'noopener noreferrer' : undefined}
                                className={`px-8 py-3 text-lg font-medium transition-colors ${isActive
                                        ? 'bg-[#5C7F67] text-[#C5FFD7]'
                                        : 'text-[#100F0F] hover:bg-black/5'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="p-6 text-sm text-[#100F0F] flex flex-col gap-4">
                <div className="flex gap-4">
                    <Link href="#" aria-label="Instagram">
                        <Instagram className="w-6 h-6 hover:text-black/70 transition-colors" />
                    </Link>
                    <Link href="#" aria-label="Facebook">
                        <Facebook className="w-6 h-6 hover:text-black/70 transition-colors" />
                    </Link>
                </div>
                <div className="leading-snug">
                    <p>©2023 東凡堂 茶道事</p>
                    <p>典百科 版權所有</p>
                    <Link href="/about" className="underline hover:text-black/70">
                        聯絡我們
                    </Link>
                    <div className="mt-2 text-xs opacity-80 space-y-1">
                        <p>Chadopedia</p>
                        <p>Copyright(C) 2023～</p>
                        <p>TUNGFANHALL</p>
                        <p>Chadopedia. All rights</p>
                        <p>reserved. Never</p>
                        <p>reproduce or</p>
                        <p>republicate without</p>
                        <p>written permission.</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
