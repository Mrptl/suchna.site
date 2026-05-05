"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function TopNavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);

      // Show if near top OR if scrolling UP
      // Hide if past top AND scrolling DOWN
      if (currentScrollY <= 600) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`
      fixed top-6 left-0 w-full z-50 px-4 md:px-8 flex flex-col items-center 
      transition-all duration-700 ease-in-out reveal-up
      ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-32 opacity-0 pointer-events-none'}
    `}>
      <nav className={`
        relative flex items-center justify-between 
        ${scrolled ? 'w-full max-w-5xl px-8' : 'w-full max-w-6xl px-10'} 
        py-3 rounded-2xl transition-all duration-500 ease-in-out
        bg-surface-container-low/40 backdrop-blur-2xl border border-outline-variant/10
        shadow-[0_20px_50px_rgba(0,0,0,0.5)]
        group
      `}>
        {/* Neon Glow Edge */}
        <div className="absolute inset-0 rounded-2xl border border-primary/10 group-hover:border-primary/20 transition-colors pointer-events-none"></div>
        
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="relative transition-transform duration-300 hover:scale-105">
            <img 
              alt="Suchna Logo" 
              className="h-8 md:h-9 w-22 md:w-24 object-cover object-center scale-120 origin-center brightness-125" 
              src="/logo-white.png"
            />
          </Link>
        </div>

        {/* Navigation Links - Center Pill */}
        <div className="hidden lg:flex items-center gap-1 bg-surface-container-high/30 rounded-xl p-1 border border-outline-variant/5">
          {['Services', 'Portfolio', 'About', 'Talent'].map((item) => (
            <Link 
              key={item} 
              href={`/${item.toLowerCase()}`}
              className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-300 relative group/link"
            >
              {item}
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-primary group-hover/link:w-1/3 transition-all duration-300 shadow-[0_0_8px_rgba(129,236,255,1)]"></span>
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <div className="flex items-center gap-4">
          <Link href="/contact" className="hidden sm:block">
            <button className="
              relative overflow-hidden
              bg-primary text-on-primary px-7 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider
              hover:shadow-[0_0_30px_rgba(129,236,255,0.4)] transition-all duration-500
              active:scale-95
            ">
              <span className="relative z-10 font-label">Contact Protocol</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </button>
          </Link>
          
          {/* Mobile Menu Trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-xl bg-surface-container-high/50 border border-outline-variant/20 flex items-center justify-center text-primary hover:bg-primary/10 transition-all"
          >
            <span className="material-symbols-outlined font-light">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden w-full max-w-sm mt-4 bg-surface-container-low/95 backdrop-blur-2xl rounded-2xl border border-outline-variant/10 p-6 shadow-2xl pop-in">
          <div className="flex flex-col gap-4">
            {['Services', 'Portfolio', 'About', 'Talent'].map((item) => (
              <Link 
                key={item} 
                href={`/${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-4 rounded-xl hover:bg-primary/5 transition-all group"
              >
                <span className="text-sm font-bold uppercase tracking-widest text-on-surface-variant group-hover:text-primary">{item}</span>
                <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

