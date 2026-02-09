'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const destinations = [
        { name: 'Australia', flag: '🇦🇺' },
        { name: 'USA', flag: '🇺🇸' },
        { name: 'Canada', flag: '🇨🇦' },
        { name: 'UK', flag: '🇬🇧' },
        { name: 'New Zealand', flag: '🇳🇿' },
        { name: 'Germany', flag: '🇩🇪' },
    ];

    return (
        <>
            {/* Top Bar */}
            <div className="hidden md:block bg-slate-800 text-white py-2">
                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-sm">
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            +977 1-4444444
                        </span>
                        <span className="flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            info@globaledupro.com
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="#" className="hover:text-primary-300 transition-colors">Student Dashboard</Link>
                        <span className="text-slate-500">|</span>
                        <Link href="#" className="flex items-center gap-2 hover:text-primary-300 transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            Login
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-white/95 backdrop-blur-lg shadow-lg'
                    : 'bg-white'
                }`}>
                <div className="max-w-7xl mx-auto px-6">
                    <nav className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                                <span className="text-white font-bold text-xl">G</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-slate-800">GlobalEdu</span>
                                <span className="text-xs text-primary-600 font-medium -mt-1">CONSULTANCY</span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-8">
                            {/* Study Abroad Dropdown */}
                            <div
                                className="relative group"
                                onMouseEnter={() => setActiveDropdown('study')}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                <button className="nav-link flex items-center gap-1 py-6">
                                    Study Abroad
                                    <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Mega Menu */}
                                <div className={`absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-white rounded-2xl shadow-2xl border border-slate-100 p-6 transition-all duration-300 ${activeDropdown === 'study' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
                                    }`}>
                                    <div className="grid grid-cols-3 gap-4">
                                        {destinations.map((dest) => (
                                            <Link
                                                key={dest.name}
                                                href={`/destinations/${dest.name.toLowerCase()}`}
                                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                                            >
                                                <span className="text-2xl">{dest.flag}</span>
                                                <span className="font-medium text-slate-700 group-hover:text-primary-600">{dest.name}</span>
                                            </Link>
                                        ))}
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-slate-100">
                                        <Link href="/destinations" className="btn-text text-sm">
                                            View All Destinations
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <Link href="/services" className="nav-link py-6">Services</Link>
                            <Link href="/about" className="nav-link py-6">About Us</Link>
                            <Link href="#" className="nav-link py-6">Universities</Link>
                            <Link href="#" className="nav-link py-6">Resources</Link>
                        </div>

                        {/* CTA Button */}
                        <div className="hidden lg:flex items-center gap-4">
                            <Link href="/contact" className="btn-primary">
                                Speak With Us
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </nav>
                </div>

                {/* Mobile Menu */}
                <div className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}>
                    <div className="px-6 py-4 space-y-4">
                        <Link href="/" className="block py-3 text-slate-700 font-medium border-b border-slate-100">Home</Link>
                        <Link href="/services" className="block py-3 text-slate-700 font-medium border-b border-slate-100">Services</Link>
                        <Link href="/about" className="block py-3 text-slate-700 font-medium border-b border-slate-100">About Us</Link>
                        <Link href="#" className="block py-3 text-slate-700 font-medium border-b border-slate-100">Universities</Link>
                        <Link href="/contact" className="btn-primary text-center block mt-4">Speak With Us</Link>
                    </div>
                </div>
            </header>
        </>
    );
}
