"use client";

import { useState } from "react";

const testimonials = [
  {
    quote: "Suchna Tech & Solutions transformed our outdated system into a sleek, modern platform. The AI automation alone saved us 20+ hours a week.",
    name: "Rajesh Sharma",
    title: "Founder, QuickBiz Traders",
    city: "Halol, Gujarat",
    initial: "R",
    category: "LOGISTICS_SYNC",
    id: "REF_HAL_0129",
  },
  {
    quote: "They understand Indian business needs like no one else. Our CRM is perfectly tailored to our workflow, with GST compliance built right in.",
    name: "Priya Mehta",
    title: "Director, Mehta Enterprises",
    city: "Vadodara, Gujarat",
    initial: "P",
    category: "FINTECH_ENGINE",
    id: "REF_VAD_0482",
  },
  {
    quote: "From concept to deployment in under 3 weeks. The website they built for us has doubled our online inquiries. Fast, and reliable.",
    name: "Amit Verma",
    title: "CEO, AV Solutions",
    city: "Ahmedabad, Gujarat",
    initial: "A",
    category: "ECOMMERCE_PROTO",
    id: "REF_AHM_0731",
  },
  {
    quote: "Implementing their AI-driven inventory management reduced our wastage by 40%. The ROI was evident within the first month.",
    name: "Sanjay Patel",
    title: "Managing Director, Patel Industrials",
    city: "Halol, Gujarat",
    initial: "S",
    category: "INDUSTRIAL_AI",
    id: "REF_HAL_0912",
  },
  {
    quote: "The team's ability to simplify complex workflows into a user-friendly mobile app is unparalleled. A game-changer for our field agents.",
    name: "Deepa Shah",
    title: "Operations Head, Shah & Co",
    city: "Surat, Gujarat",
    initial: "D",
    category: "FIELD_OPS_APP",
    id: "REF_SUR_0255",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Decorative Data */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-outline-variant/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Sidebar Navigation - Node Style */}
          <div className="lg:col-span-4 space-y-4 relative reveal-up">
            <div className="mb-8">
               <span className="text-primary font-label text-[0.6rem] font-bold tracking-[0.4em] uppercase border-l-2 border-primary pl-4">Proven Value</span>
               <h2 className="font-headline text-3xl md:text-4xl font-bold mt-4 text-white">Project_Audits</h2>
            </div>
            
            {/* Scrollable Container with Fading Masks */}
            <div className="relative group/scroll">
              <div className="max-h-[460px] overflow-y-auto pr-2 flex flex-col gap-3 custom-scrollbar scroll-smooth">
                {testimonials.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`group relative p-4 pl-6 rounded-xl text-left transition-all duration-300 border ${
                      i === active 
                        ? "bg-surface-container-high border-primary/40 shadow-[0_0_20px_rgba(129,236,255,0.05)]" 
                        : "bg-surface-container-low border-outline-variant/10 hover:border-primary/20"
                    }`}
                  >
                    <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full transition-all duration-500 ${
                      i === active ? "bg-primary" : "bg-outline-variant/20 group-hover:bg-primary/40"
                    }`} />
                    
                    <div className="flex justify-between items-center mb-1">
                      <span className={`font-mono text-[0.6rem] tracking-widest ${i === active ? "text-primary" : "text-on-surface-variant/40"}`}>
                        {item.id}
                      </span>
                      {i === active && (
                        <span className="flex gap-1">
                          {[...Array(3)].map((_, j) => (
                            <span key={j} className="w-[3px] h-[3px] bg-primary rounded-full animate-pulse" />
                          ))}
                        </span>
                      )}
                    </div>
                    <h3 className={`font-headline font-bold text-sm ${i === active ? "text-white" : "text-on-surface-variant/60"}`}>
                      {item.name}
                    </h3>
                    <p className="text-[0.65rem] text-on-surface-variant/40 font-mono tracking-tighter">
                      {item.category}
                    </p>
                  </button>
                ))}
              </div>
              
              {/* Fading Masks for long lists */}
              <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-background to-transparent pointer-events-none opacity-0 group-hover/scroll:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-background to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Main Visual Content Viewport */}
          <div className="lg:col-span-8 relative pop-in delay-200">
            <div className="glass-card min-h-[440px] p-8 md:p-12 rounded-[2rem] border border-primary/10 relative overflow-hidden flex flex-col justify-between group">
              
              {/* Top Meta Info */}
              <div className="flex justify-between items-start relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary transition-transform group-hover:scale-110">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-primary tracking-widest uppercase">Verification Active</p>
                    <p className="text-xs text-on-surface-variant">{testimonials[active].city}</p>
                  </div>
                </div>
                <span className="font-headline text-8xl text-primary/5 select-none font-black translate-y-[-20px] transition-all group-hover:text-primary/10 group-hover:translate-x-2">&ldquo;</span>
              </div>

              {/* Quote Content */}
              <div className="relative z-10 py-6">
                <p className="font-headline text-xl md:text-3xl font-medium leading-tight text-white tracking-tight">
                  {testimonials[active].quote}
                </p>
              </div>

              {/* Bottom Attribution */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10 mt-auto pt-8 border-t border-outline-variant/10">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-tertiary/20 flex items-center justify-center text-white font-headline border border-primary/30 relative shadow-[0_0_15px_rgba(129,236,255,0.1)] group-hover:shadow-primary/20 transition-all">
                     <span className="relative z-10 font-bold text-xl">{testimonials[active].initial}</span>
                     <div className="absolute inset-0 bg-primary/10 animate-pulse rounded-2xl" />
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-lg text-white leading-none mb-1">{testimonials[active].name}</h4>
                    <p className="text-on-surface-variant text-xs">{testimonials[active].title}</p>
                  </div>
                </div>

                {/* Rating / Metadata Bits */}
                <div className="space-y-3 md:text-right">
                  <div className="flex gap-1 md:justify-end">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-primary text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-[10px] font-mono text-on-surface-variant/40 tracking-wider">
                     <span>STATUS: DEPLOYED</span>
                     <span className="w-1 h-1 bg-primary rounded-full" />
                     <span>ROI: OPTIMAL</span>
                  </div>
                </div>
              </div>

              {/* Decorative Scanning Edge */}
              <div className="absolute top-0 right-0 h-full w-[2px] bg-gradient-to-b from-transparent via-primary/30 to-transparent translate-x-[1px]" />
            </div>
            
            {/* Quick Navigation Control */}
            <div className="mt-8 flex items-center gap-4">
               <div className="flex gap-1 h-[2px] bg-white/5 flex-grow max-w-[100px] overflow-hidden rounded-full">
                  <div 
                    className="h-full bg-primary transition-all duration-500 ease-out" 
                    style={{ width: `${((active + 1) / testimonials.length) * 100}%` }} 
                  />
               </div>
               <div className="flex gap-2">
                 <button 
                   onClick={() => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)}
                   className="w-10 h-10 rounded-lg border border-outline-variant/20 flex items-center justify-center hover:border-primary/40 text-on-surface-variant hover:text-primary transition-all active:scale-90"
                 >
                   <span className="material-symbols-outlined text-sm">chevron_left</span>
                 </button>
                 <button 
                   onClick={() => setActive((a) => (a + 1) % testimonials.length)}
                   className="w-10 h-10 rounded-lg border border-outline-variant/20 flex items-center justify-center hover:border-primary/40 text-on-surface-variant hover:text-primary transition-all active:scale-90"
                 >
                   <span className="material-symbols-outlined text-sm">chevron_right</span>
                 </button>
               </div>
            </div>
          </div>

        </div>
      </div>
      
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(129, 236, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(129, 236, 255, 0.3);
        }
      `}</style>
    </section>
  );
}
