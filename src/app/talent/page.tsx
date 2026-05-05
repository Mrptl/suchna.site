"use client";

import { useState } from "react";
import Link from "next/link";

export default function TalentPage() {
  const [activeTab, setActiveTab] = useState<'talent' | 'client'>('talent');

  const verticals = [
    {
      id: "PROD",
      title: "Product Architecture",
      desc: "Architecting the core logic and human interaction layers for enterprise-grade digital systems."
    },
    {
      id: "FRONT",
      title: "Elite Frontend",
      desc: "Engineering high-performance, frame-perfect interfaces using React, Next.js, and GLSL."
    },
    {
      id: "BACK",
      title: "Robust Backend",
      desc: "Building massive, scalable back-end protocols with Go, Rust, and distributed architectures."
    },
    {
      id: "DESIGN",
      title: "Strategic Design",
      desc: "Defining the visual identity and structural harmony for the next generation of software."
    }
  ];

  const protocols = [
    {
      id: "01",
      title: "Deep Alignment",
      desc: "Synchronizing on technical vision, project duration, and cultural resonance."
    },
    {
      id: "02",
      title: "Resource Pod Activation",
      desc: "Selecting the optimal talent vertical for your specific architectural needs."
    },
    {
      id: "03",
      title: "Deployment Protocol",
      desc: "Zero-latency integration into your product lifecycle and release schedule."
    }
  ];

  return (
    <main className="min-h-screen bg-background pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* --- Talent Hero --- */}
      <header className="mb-24 reveal-up text-center md:text-left">
        <label className="text-[0.6rem] font-bold tracking-[0.5em] uppercase text-primary/70 mb-4 block">Deployment Protocol</label>
        <h1 className="font-headline text-5xl md:text-8xl font-bold tracking-tighter leading-none mb-8">
          <span className="text-on-surface block">Elite Talent.</span>
          <span className="italic font-light text-on-surface-variant block">On-Demand.</span>
        </h1>
        <p className="max-w-xl text-lg text-on-surface-variant leading-relaxed mb-10 opacity-80 mx-auto md:mx-0">
          The lab bridges the gap between vision and execution. We deploy elite engineering pods to architect India's digital future.
        </p>

        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <button 
            onClick={() => { setActiveTab('client'); document.getElementById('brief-form')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_30px_rgba(129,236,255,0.3)] transition-all flex items-center gap-3 group"
          >
            Hire the Lab
            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_outward</span>
          </button>
          <button 
            onClick={() => { setActiveTab('talent'); document.getElementById('brief-form')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="bg-surface-container-high border border-outline-variant/20 text-on-surface px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-surface-container-highest transition-all"
          >
            Join the Lab
          </button>
        </div>
      </header>

      {/* --- Vertical Grid --- */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
        {verticals.map((v, i) => (
          <div 
            key={i} 
            className="group p-8 rounded-2xl bg-surface-container-low border border-outline-variant/5 hover:border-primary/20 transition-all duration-700 pop-in"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="text-[0.5rem] font-mono tracking-widest text-primary/50 mb-6">{v.id}</div>
            <h3 className="text-lg font-headline font-bold text-on-surface mb-3 tracking-tight">{v.title}</h3>
            <p className="text-xs text-on-surface-variant/70 leading-relaxed group-hover:text-on-surface-variant transition-colors">
              {v.desc}
            </p>
          </div>
        ))}
      </section>

      {/* --- Process --- */}
      <section className="mb-40 max-w-4xl">
        <div className="space-y-16">
          {protocols.map((p, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-8 md:gap-16 reveal-up" style={{ animationDelay: `${i * 150}ms` }}>
              <span className="font-headline text-5xl md:text-7xl font-light text-primary/10 tracking-tighter self-start md:w-32">
                {p.id}
              </span>
              <div className="space-y-4 flex-grow">
                <h4 className="text-xl md:text-2xl font-bold text-on-surface tracking-tight">{p.title}</h4>
                <p className="text-on-surface-variant opacity-80 leading-relaxed max-w-xl">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- The Brief Form --- */}
      <section id="brief-form" className="reveal-up">
        <div className="bg-surface-container/30 backdrop-blur-3xl rounded-[2.5rem] p-10 md:p-20 border border-outline-variant/10 relative overflow-hidden group">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
            <div className="max-w-xl">
              <h2 className="font-headline text-4xl md:text-6xl font-bold mb-6 tracking-tighter">Submit your brief.</h2>
              <p className="text-on-surface-variant text-lg">Every great architectural feat starts with a single line of thought.</p>
            </div>
            
            <div className="flex p-1 bg-surface-container-high rounded-xl border border-outline-variant/10">
              <button 
                onClick={() => setActiveTab('client')}
                className={`px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'client' ? 'bg-primary text-on-primary shadow-lg' : 'text-on-surface-variant hover:text-on-surface'}`}
              >
                Hire
              </button>
              <button 
                onClick={() => setActiveTab('talent')}
                className={`px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'talent' ? 'bg-primary text-on-primary shadow-lg' : 'text-on-surface-variant hover:text-on-surface'}`}
              >
                Join
              </button>
            </div>
          </div>
          
          <form className="space-y-16 max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
              <div className="relative group/field">
                <input className="peer w-full bg-transparent border-0 border-b border-outline-variant/30 py-3 focus:ring-0 focus:border-primary transition-all text-on-surface text-xl" id="name" name="name" placeholder=" " type="text" required/>
                <label className="absolute left-0 top-3 text-[0.6rem] font-bold tracking-[0.3em] uppercase text-on-surface-variant/40 transition-all peer-focus:text-primary peer-[:not(:placeholder-shown)]:text-primary" htmlFor="name">Full Name / Identity</label>
              </div>
              <div className="relative group/field">
                <input className="peer w-full bg-transparent border-0 border-b border-outline-variant/30 py-3 focus:ring-0 focus:border-primary transition-all text-on-surface text-xl" id="email" name="email" placeholder=" " type="email" required/>
                <label className="absolute left-0 top-3 text-[0.6rem] font-bold tracking-[0.3em] uppercase text-on-surface-variant/40 transition-all peer-focus:text-primary peer-[:not(:placeholder-shown)]:text-primary" htmlFor="email">Email Address</label>
              </div>
              <div className="relative group/field">
                <input className="peer w-full bg-transparent border-0 border-b border-outline-variant/30 py-3 focus:ring-0 focus:border-primary transition-all text-on-surface text-xl" id="link" name="link" placeholder=" " type="url"/>
                <label className="absolute left-0 top-3 text-[0.6rem] font-bold tracking-[0.3em] uppercase text-on-surface-variant/40 transition-all peer-focus:text-primary peer-[:not(:placeholder-shown)]:text-primary" htmlFor="link">
                  {activeTab === 'client' ? 'Company LinkedIn / Website' : 'Portfolio / GitHub / LinkedIn'}
                </label>
              </div>
              <div className="relative group/field">
                <input className="peer w-full bg-transparent border-0 border-b border-outline-variant/30 py-3 focus:ring-0 focus:border-primary transition-all text-on-surface text-xl" id="budget_role" name="budget_role" placeholder=" " type="text"/>
                <label className="absolute left-0 top-3 text-[0.6rem] font-bold tracking-[0.3em] uppercase text-on-surface-variant/40 transition-all peer-focus:text-primary peer-[:not(:placeholder-shown)]:text-primary" htmlFor="budget_role">
                  {activeTab === 'client' ? 'Project Budget Range' : 'Primary Technical Vertical'}
                </label>
              </div>
            </div>

            <div className="relative group/field">
              <textarea className="peer w-full bg-transparent border-0 border-b border-outline-variant/30 py-3 focus:ring-0 focus:border-primary transition-all text-on-surface text-xl resize-none" id="message" name="message" placeholder=" " rows={3} required></textarea>
              <label className="absolute left-0 top-3 text-[0.6rem] font-bold tracking-[0.3em] uppercase text-on-surface-variant/40 transition-all peer-focus:text-primary peer-[:not(:placeholder-shown)]:text-primary" htmlFor="message">
                {activeTab === 'client' ? 'The Vision / Brief' : 'Tell the Lab about your architectural style'}
              </label>
            </div>

            <button className="bg-primary text-on-primary px-16 py-6 rounded-full font-bold text-sm uppercase tracking-widest hover:shadow-[0_0_50px_rgba(129,236,255,0.4)] transition-all duration-500 active:scale-95">
              Submit Brief
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
