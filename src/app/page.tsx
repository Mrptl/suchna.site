import Link from "next/link";
import StatsSection from "@/components/StatsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ProcessSection from "@/components/ProcessSection";
import IndiaFirstSection from "@/components/IndiaFirstSection";
import FAQSection from "@/components/FAQSection";
import ConsultationCTA from "@/components/ConsultationCTA";
import HumanStorySection from "@/components/HumanStorySection";

export default function Home() {
  return (
    <>
      <main className="pt-20">
        {/* ─── Hero Section: The Luminescent Monolith ─── */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] fade-in-blur delay-500"></div>
            <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[40%] bg-tertiary/5 rounded-full blur-[100px] fade-in-blur delay-700"></div>
          </div>
          <div className="max-w-7xl mx-auto px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-2 reveal-up">
                <span className="w-8 h-[1px] bg-primary/30"></span>
                <span className="text-[0.7rem] font-bold tracking-[0.5em] uppercase text-on-surface-variant/60">Simple. Smart. Suchna.</span>
              </div>
              <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-tight text-white flex flex-col delay-100">
                <span className="mask-reveal">
                  <span className="italic font-light text-on-surface block">Building India's</span>
                </span>
                <span className="mask-reveal delay-200">
                  <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary block">Digital Backbone.</span>
                </span>
              </h1>
              <p className="text-on-surface-variant text-lg md:text-xl max-w-xl leading-relaxed reveal-up delay-200">
                Suchna Tech & Solutions — We engineer high-performance digital ecosystems where elite AI integration meets bespoke architectural mastery, born from 2023 inception.
              </p>
              <div className="flex flex-wrap gap-4 pt-4 reveal-up delay-300">
                <Link href="/contact" className="px-8 py-4 bg-primary text-on-primary rounded-lg font-bold text-lg hover:shadow-[0_0_30px_rgba(129,236,255,0.3)] transition-all duration-300 flex items-center gap-2">
                  Start Your Build
                  <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
                <Link href="/portfolio" className="px-8 py-4 bg-transparent border border-outline-variant/30 text-on-surface rounded-lg font-bold text-lg hover:bg-surface-container-high transition-all duration-300">
                  Our Portfolio
                </Link>
              </div>
              {/* Trust indicators */}
              <div className="flex flex-wrap items-center gap-6 pt-2 reveal-up delay-500">
                <span className="flex items-center gap-2 text-on-surface-variant text-xs font-label">
                  <svg className="w-4 h-3 rounded-[1px]" viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg">
                    <path fill="#FF9933" d="M0 0h640v160H0z" />
                    <path fill="#fff" d="M0 160h640v160H0z" />
                    <path fill="#138808" d="M0 320h640v160H0z" />
                    <g transform="translate(320 240) scale(1.06667)">
                      <circle r="20" fill="none" stroke="#000080" strokeWidth="1" />
                      <circle r="17.5" fill="#000080" />
                      <circle r="3.5" fill="#fff" />
                      <g fill="#000080">
                        {Array.from({ length: 24 }).map((_, i) => (
                          <path key={i} transform={`rotate(${i * 15})`} d="M0-20l2 2v3.6l-2 2-2-2v-3.6z" />
                        ))}
                      </g>
                    </g>
                  </svg>
                  India-First
                </span>
                <span className="flex items-center gap-2 text-on-surface-variant text-xs font-label">
                  <span className="material-symbols-outlined text-sm text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                  24hr Proposal
                </span>
                <span className="flex items-center gap-2 text-on-surface-variant text-xs font-label">
                  <span className="material-symbols-outlined text-sm text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                  Secure & Compliant
                </span>
              </div>
            </div>
            <div className="relative flex flex-col items-center justify-center zoom-out">
              <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-high border border-outline-variant/15 w-fit rounded-full mb-6 delay-500">
                <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
                <span className="text-[0.65rem] font-bold tracking-[0.2em] text-on-surface-variant uppercase">Trusted in Gujarat | ગુજરાતમાં વિશ્વસનીય</span>
              </div>
              <div className="relative w-full aspect-square max-w-md group">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-tertiary/20 rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity"></div>
                <div className="glass-card relative z-10 w-full h-full rounded-2xl border border-primary/20 flex flex-col items-center justify-center p-8 overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
                  <img
                    alt="Suchna Tech & Solutions Digital"
                    className="w-48 h-48 object-contain mb-8 filter drop-shadow-[0_0_15px_rgba(129,236,255,0.5)]"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfercZjii1aEXpBGlhwvGQKmQLW-AXXXeGcV-uPY3Na0HwB1NxYWsLuzjACaM5oaUhDV0tPw6z6QpPoqb76FMe9Nu9gDBiffGXu_nUNA0qk1MTE4J3PLbBV70NI2kwdx9klpNp3SI5ahImwgYA67xihWvzUoFhMgkfm9hOpSXSDqCZFJ4Pg4DL9b4effjz00MrUEfqO6AQF1N1u5_Y0BtIt0CTHsPwbRb94V8263c9_WvrjSWsaZC2u0lCY47DRStarP97q16zt18"
                  />
                  <div className="w-full space-y-4">
                    <div className="h-2 bg-surface-container-highest rounded-full w-3/4"></div>
                    <div className="h-2 bg-surface-container-highest rounded-full w-1/2"></div>
                    <div className="h-2 bg-primary/20 rounded-full w-2/3"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Stats / Results ─── */}
        <StatsSection />

        {/* ─── Human Story / About ─── */}
        <HumanStorySection />

        {/* ─── Services Section: Bento Grid Editorial ─── */}
        <section id="services" className="py-24 bg-surface-container-low relative">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 reveal-up">
              <div>
                <span className="text-primary font-label text-xs font-bold tracking-[0.3em] uppercase">Core Capabilities</span>
                <h2 className="font-headline text-4xl md:text-5xl font-medium mt-4 text-white">Elite Engineering Solutions</h2>
              </div>
              <p className="text-on-surface-variant max-w-md text-sm md:text-base mb-2">
                Leveraging cutting-edge technologies to create seamless, high-performance digital platforms — from Halol to the rest of India.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6">
              {/* Web Dev */}
              <div className="md:col-span-3 lg:col-span-4 glass-card p-8 rounded-2xl group hover:border-primary/40 transition-colors pop-in delay-100">
                <span className="material-symbols-outlined text-primary text-4xl mb-6 block" style={{ fontVariationSettings: "'FILL' 1" }}>terminal</span>
                <h3 className="font-headline text-xl font-bold mb-4 text-white">Web Development</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Ultra-fast, scalable web architectures built with React, Next.js, and high-concurrency backend systems.</p>
                <div className="flex gap-2">
                  <span className="text-[0.6rem] px-2 py-1 bg-surface-bright rounded text-primary">NEXT.JS</span>
                  <span className="text-[0.6rem] px-2 py-1 bg-surface-bright rounded text-primary">AWS</span>
                </div>
              </div>
              {/* AI Automations */}
              <div className="md:col-span-3 lg:col-span-8 glass-card p-8 rounded-2xl group hover:border-tertiary/40 transition-colors flex flex-col lg:flex-row gap-8 items-start pop-in delay-200">
                <div className="flex-1">
                  <span className="material-symbols-outlined text-tertiary text-4xl mb-6 block" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
                  <h3 className="font-headline text-2xl font-bold mb-4 text-white">AI Automations</h3>
                  <p className="text-on-surface-variant text-base leading-relaxed mb-6">Integrating LLMs and custom machine learning pipelines to automate complex business workflows and decision-making processes.</p>
                  <button className="text-tertiary font-bold flex items-center gap-2 group-hover:gap-4 transition-all">Learn More <span className="material-symbols-outlined">arrow_right_alt</span></button>
                </div>
                <div className="w-full lg:w-1/3 aspect-video bg-surface-container-highest rounded-xl overflow-hidden border border-outline-variant/10">
                  <div className="w-full h-full bg-gradient-to-br from-tertiary/20 to-transparent flex items-center justify-center">
                    <span className="text-tertiary text-xs font-mono animate-pulse">PROCESS_INITIALIZING...</span>
                  </div>
                </div>
              </div>
              {/* SaaS/CRM */}
              <div className="md:col-span-3 lg:col-span-5 glass-card p-8 rounded-2xl group hover:border-primary/40 transition-colors pop-in delay-300">
                <span className="material-symbols-outlined text-primary text-4xl mb-6 block" style={{ fontVariationSettings: "'FILL' 1" }}>hub</span>
                <h3 className="font-headline text-xl font-bold mb-4 text-white">SaaS &amp; CRM Systems</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">Centralized digital hubs that streamline operations, customer relations, and data analytics — GST-ready and UPI-integrated.</p>
              </div>
              {/* UI/UX */}
              <div className="md:col-span-3 lg:col-span-3 glass-card p-8 rounded-2xl group hover:border-primary/40 transition-colors">
                <span className="material-symbols-outlined text-primary text-4xl mb-6 block" style={{ fontVariationSettings: "'FILL' 1" }}>layers</span>
                <h3 className="font-headline text-xl font-bold mb-4 text-white">UI/UX Design</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">High-end editorial interfaces that prioritize user clarity and aesthetic authority.</p>
              </div>
              {/* Graphic Design */}
              <div className="md:col-span-6 lg:col-span-4 glass-card p-8 rounded-2xl group hover:border-primary/40 transition-colors">
                <span className="material-symbols-outlined text-primary text-4xl mb-6 block" style={{ fontVariationSettings: "'FILL' 1" }}>polyline</span>
                <h3 className="font-headline text-xl font-bold mb-4 text-white">Graphic Design</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">Brand identity systems that command respect and establish market dominance through visual storytelling.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── How We Work ─── */}
        <ProcessSection />

        {/* ─── India First ─── */}
        <IndiaFirstSection />

        {/* ─── Recent Work Preview ─── */}
        <section id="portfolio" className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16">
              <span className="text-tertiary font-label text-xs font-bold tracking-[0.3em] uppercase">Archive</span>
              <h2 className="font-headline text-4xl md:text-5xl font-medium mt-4 text-white">Recent Artifacts</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6 group">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <img alt="Bhagawati Timber's" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuGl4vm_wUkSXAeNkWKEPG4h7b8-_5ASJXTQdVJPiSZf9dabuszwAumZSd6GYft_MhaLYrdr8tJdFHLTQMIsM7PNBWHwyEBY4-Vk7bLgt8ty9Shdnb6XfS6mK5wXODrZfHyY4a4cPAPjAmhOZJzX7keFBi5xOEnyevDeXF885SH09xaUUFVNgt3dV5cNaYVNcZgljGtCdGlgKLGu82kqKJcN1t7sms4TEbrF9oPIPbDrJhmkO_A5OKx7yfKGVqpXkyGqPo8w4yIGzc" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                  <div className="absolute bottom-6 left-6">
                    <span className="bg-primary/20 backdrop-blur-md text-primary px-3 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-widest">E-Commerce Portfolio</span>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-headline font-bold text-white group-hover:text-primary transition-colors">Bhagawati Timber&apos;s</h3>
                    <p className="text-on-surface-variant mt-2">Premium product catalog and digital storefront for timber architecture.</p>
                  </div>
                  <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">north_east</span>
                </div>
              </div>
              <div className="space-y-6 group">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <img alt="Andani Polymers" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrYqj7Gv2yXmROegElxdRbruEo486imZfsrxnRQqivyFBcu0qMbyqjsWDMBUrd8BoXWWSGWl9Rl84a0dgNXevKjUKruk4jiMdrgLExAY0ktXOFwuOU7aOH10V54BdZRg49g7vLgXr7xlg-DngHazm8MfLR4IlFFLPHIGYx5ykb9ry7JdS6KF8WtRnFIwKploGmpQFtz3zI6Gv8iKwfGRC5cHumR-z5EuWCXyydXe9iP5heIBOnQDg8ITIXJL5XKeGqYkmylQic6mM" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                  <div className="absolute bottom-6 left-6">
                    <span className="bg-tertiary/20 backdrop-blur-md text-tertiary px-3 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-widest">Industrial Tech</span>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-headline font-bold text-white group-hover:text-tertiary transition-colors">Andani Polymers</h3>
                    <p className="text-on-surface-variant mt-2">Manufacturing-ready digital gateway for industry-grade polymers.</p>
                  </div>
                  <span className="material-symbols-outlined text-outline-variant group-hover:text-tertiary transition-colors">north_east</span>
                </div>
              </div>
            </div>
            <div className="mt-16 flex justify-center">
              <Link href="/portfolio" className="group flex items-center gap-4 text-on-surface hover:text-primary transition-all">
                <span className="font-headline font-bold tracking-widest uppercase">View All Projects</span>
                <span className="w-12 h-[1px] bg-outline-variant group-hover:bg-primary transition-all"></span>
                <span className="material-symbols-outlined text-sm">open_in_new</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ─── Testimonials ─── */}
        <TestimonialsSection />

        {/* ─── FAQ ─── */}
        <FAQSection />

        {/* ─── Consultation CTA ─── */}
        <div id="consultation">
          <ConsultationCTA />
        </div>
      </main>
    </>
  );
}
