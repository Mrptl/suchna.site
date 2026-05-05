"use client";

import Link from 'next/link';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background w-full border-t border-outline-variant/5 pt-32 pb-12 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Massive Outlined Headline (Neno Style) */}
        <div className="mb-24 reveal-up">
          <h2 className="text-[14vw] font-black leading-none tracking-tighter text-white/5 select-none" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>
            CONNECT.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          {/* Navigation Column */}
          <div className="space-y-6 reveal-up" style={{ animationDelay: '100ms' }}>
            <label className="text-[0.6rem] font-bold tracking-[0.4em] uppercase text-primary/70">Protocol</label>
            <ul className="space-y-4">
              {['Services', 'Portfolio', 'About', 'Talent'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`} className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-primary group-hover:w-3 transition-all"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Column */}
          <div className="space-y-6 reveal-up" style={{ animationDelay: '200ms' }}>
            <label className="text-[0.6rem] font-bold tracking-[0.4em] uppercase text-primary/70">Network</label>
            <ul className="space-y-4">
              {[
                { name: 'LinkedIn', url: 'https://www.linkedin.com/company/109125253/admin/dashboard/' },
                { name: 'GitHub', url: 'https://github.com/suchnaconsulting26-dotcom' },
                { name: 'Instagram', url: 'https://www.instagram.com/5uchna/' },
                { name: 'Twitter (X)', url: 'https://www.linkedin.com/company/109125253/admin/dashboard/' }
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-primary group-hover:w-3 transition-all"></span>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div className="space-y-6 reveal-up" style={{ animationDelay: '300ms' }}>
            <label className="text-[0.6rem] font-bold tracking-[0.4em] uppercase text-primary/70">Legal</label>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service', 'Cookie Protocol'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(/ /g, '-')}`} className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-primary group-hover:w-3 transition-all"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact/Location Column */}
          <div className="space-y-6 reveal-up" style={{ animationDelay: '400ms' }}>
            <label className="text-[0.6rem] font-bold tracking-[0.4em] uppercase text-primary/70">Base</label>
            <div className="space-y-4">
              <p className="text-sm text-on-surface leading-loose font-medium">
                HALOL / GUJARAT / INDIA <br />
                work.suchna@gmail.com <br />
                +91 73831 99955 <br />
                +91 94094 40195
              </p>
              <button
                onClick={scrollToTop}
                className="w-10 h-10 rounded-full border border-outline-variant/20 flex items-center justify-center hover:border-primary hover:text-primary transition-all group"
              >
                <span className="material-symbols-outlined text-sm group-hover:-translate-y-1 transition-transform">north</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 pt-12 border-t border-outline-variant/10 reveal-up" style={{ animationDelay: '500ms' }}>
          <div className="space-y-2">
            <Link href="/" className="inline-block">
              <img
                alt="Suchna Tech & Solutions"
                className="h-10 w-auto object-cover scale-125 origin-left brightness-125 contrast-125 mb-4"
                src="/logo-white.png"
              />
            </Link>
            <p className="text-[0.6rem] font-bold tracking-[0.2em] uppercase text-on-surface-variant opacity-40">
              © 2024 SUCHNA TECH & SOLUTIONS ALL RIGHTS RESERVED.
            </p>
          </div>
          <div className="text-[0.6rem] font-bold tracking-[0.2em] uppercase text-on-surface-variant opacity-40 flex flex-col items-end gap-2">
            <div className="flex items-center gap-4">
              <span className="w-12 h-[1px] bg-outline-variant/20"></span>
              ARCHITECTED BY SUCHNA TECH & SOLUTIONS.
            </div>
            <span className="text-[0.5rem] tracking-[0.4em] text-primary/40">SIMPLE. SMART. SUCHNA.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

