export default function ContactPage() {
  return (
    <div className="pt-24 pb-20">
    <main className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Hero Header */}
      <header className="mb-20 text-center md:text-left relative overflow-hidden reveal-up">
        <div className="inline-flex items-center space-x-3 mb-6 bg-surface-container-high px-4 py-1.5 rounded-full ghost-border delay-100">
          <span className="w-2 h-2 rounded-full bg-tertiary ai-pulse"></span>
          <span className="text-[0.75rem] font-bold tracking-[0.05em] uppercase text-on-surface-variant">Strategic Interface Active</span>
        </div>
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-on-surface tracking-tight leading-[1.1] mb-6 delay-200">
          Let's Architect Your <br/>
          <span className="text-primary text-neon">Future</span>
        </h1>
        <p className="max-w-2xl text-lg text-on-surface-variant leading-relaxed delay-300">
          Transforming complexity into clarity. Connect with our principal architects to define the next evolution of your digital ecosystem.
        </p>
      </header>
{/*  Main Content Bento Grid  */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
  {/* Contact Form Section */}
  <section className="lg:col-span-7 bg-surface-container-low rounded-2xl p-8 md:p-12 ghost-border relative overflow-hidden pop-in delay-200">
    <div className="absolute top-0 right-0 p-8 opacity-10">
      <span className="material-symbols-outlined text-9xl">terminal</span>
    </div>
    <h2 className="font-headline text-3xl font-medium mb-12 flex items-center gap-3">
      <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>dataset</span>
      Project Vision
    </h2>
    <form className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="relative group">
          <input className="peer w-full bg-transparent border-0 border-b border-outline-variant py-3 focus:ring-0 focus:border-primary transition-all text-on-surface" id="name" name="name" placeholder=" " type="text"/>
          <label className="absolute left-0 top-3 text-on-surface-variant transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs" htmlFor="name">Name</label>
        </div>
        <div className="relative group">
          <input className="peer w-full bg-transparent border-0 border-b border-outline-variant py-3 focus:ring-0 focus:border-primary transition-all text-on-surface" id="company" name="company" placeholder=" " type="text"/>
          <label className="absolute left-0 top-3 text-on-surface-variant transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs" htmlFor="company">Company</label>
        </div>
      </div>
      <div className="relative group">
        <textarea className="peer w-full bg-transparent border-0 border-b border-outline-variant py-3 focus:ring-0 focus:border-primary transition-all text-on-surface resize-none" id="vision" name="vision" placeholder=" " rows={4}></textarea>
        <label className="absolute left-0 top-3 text-on-surface-variant transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs" htmlFor="vision">Project Vision &amp; Goals</label>
      </div>
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-6">
        <div className="flex items-center gap-4 text-on-surface-variant">
          <span className="material-symbols-outlined text-primary">schedule</span>
          <span className="text-sm font-label font-bold tracking-wider">Response time: &lt; 2 hours (IST)</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <button className="w-full sm:w-auto border border-green-500/30 text-green-400 bg-green-900/10 px-8 py-4 rounded-lg font-bold hover:bg-green-900/30 transition-all flex items-center justify-center gap-2">
            WhatsApp Us
          </button>
          <button className="w-full md:w-auto bg-primary text-on-primary px-10 py-4 rounded-lg font-bold hover:shadow-[0_0_25px_rgba(129,236,255,0.4)] transition-all active:scale-95">
            Initiate Protocol
          </button>
        </div>
      </div>
    </form>
  </section>
  {/* Strategy Audit / Scheduling */}
  <aside className="lg:col-span-5 space-y-8 pop-in delay-500">
{/*  Time Selector Card  */}
<div className="bg-surface-container rounded-2xl p-8 ghost-border">
<h3 className="font-headline text-2xl font-medium mb-2">Book a Strategic Audit</h3>
<p className="text-on-surface-variant text-sm mb-4 leading-relaxed">Select a high-priority slot for a 30-minute infrastructure review via Calendly.</p>
<p className="text-xs text-primary font-bold mb-6 bg-primary/10 w-fit px-3 py-1 rounded">✓ Strategy calls available in English & Hindi</p>
<div className="grid grid-cols-2 gap-4 mb-8">
<div className="p-4 rounded-xl bg-surface-container-high border border-primary/20 flex flex-col items-center justify-center cursor-pointer hover:bg-surface-bright transition-all group">
<span className="text-xs font-bold text-primary mb-1 uppercase tracking-widest">Oct 24</span>
<span className="text-xl font-headline font-bold">09:00</span>
</div>
<div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex flex-col items-center justify-center cursor-pointer hover:border-primary/40 transition-all">
<span className="text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-widest">Oct 24</span>
<span className="text-xl font-headline font-bold opacity-60">11:30</span>
</div>
<div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex flex-col items-center justify-center cursor-pointer hover:border-primary/40 transition-all">
<span className="text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-widest">Oct 25</span>
<span className="text-xl font-headline font-bold opacity-60">14:00</span>
</div>
<div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex flex-col items-center justify-center cursor-pointer hover:border-primary/40 transition-all">
<span className="text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-widest">Oct 26</span>
<span className="text-xl font-headline font-bold opacity-60">10:00</span>
</div>
</div>
<button className="w-full py-4 rounded-lg border border-primary/30 text-primary font-bold hover:bg-primary/5 transition-all">
                        View Full Calendar
                    </button>
</div>
{/*  Office Locations  */}
<div className="bg-surface-container-low rounded-2xl p-8 ghost-border relative overflow-hidden group">
<div className="absolute inset-0 opacity-20 pointer-events-none grayscale group-hover:grayscale-0 transition-all duration-700">
<img alt="Global digital network" className="w-full h-full object-cover" data-alt="high-tech global digital map showing connected nodes across continents in neon cyan on deep black background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6v7ChidUIUORj3-2nI7-989w-XGbde4ixHB9JnKWPPGpcLY32qoo48MP4iTStzPiCPnYbpJF7P_5j0dSbSBY_ZQmO9aa5e2hF_D6OLsirmX-Tjv3zns5SbBCg7H6L89X-EINHo349qi1Gd_TyUdFOf3DNeoJW623JbAUuZdqdEyj8jZoUc4jz2JBHAMAAepNYZC38-o2GsapronRrmR4PqVo80ylGgb8H3XsUa3yiZp5GrJk29l6sUa6W4HkEBVS5FQfJ7pfpa2Y"/>
</div>
<div className="relative z-10">
<h3 className="font-headline text-xl font-medium mb-6">Direct Contact</h3>
<div className="space-y-4">
<div className="flex justify-between items-center pb-3 border-b border-outline-variant/10">
<span className="font-bold text-sm tracking-wide">Email</span>
<span className="text-on-surface-variant text-xs">work.suchna@gmail.com</span>
</div>
<div className="flex justify-between items-center pb-3 border-b border-outline-variant/10">
<span className="font-bold text-sm tracking-wide">Phone</span>
<span className="text-on-surface-variant text-xs">+91 73831 99955</span>
</div>
<div className="flex justify-between items-center">
<span className="font-bold text-sm tracking-wide">Alt Phone</span>
<span className="text-on-surface-variant text-xs">+91 94094 40195</span>
</div>
</div>
</div>
</div>
</aside>
</div>
{/*  Trust Section  */}
<section className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-outline-variant/10">
<div className="text-center md:text-left">
<div className="text-3xl font-headline font-bold text-primary mb-1">500+</div>
<div className="text-[0.75rem] font-bold uppercase tracking-widest text-on-surface-variant">Deployments</div>
</div>
<div className="text-center md:text-left">
<div className="text-3xl font-headline font-bold text-primary mb-1">99.9%</div>
<div className="text-[0.75rem] font-bold uppercase tracking-widest text-on-surface-variant">Uptime SLA</div>
</div>
<div className="text-center md:text-left">
<div className="text-3xl font-headline font-bold text-primary mb-1">15+</div>
<div className="text-[0.75rem] font-bold uppercase tracking-widest text-on-surface-variant">Countries</div>
</div>
<div className="text-center md:text-left">
<div className="text-3xl font-headline font-bold text-primary mb-1">24/7</div>
<div className="text-[0.75rem] font-bold uppercase tracking-widest text-on-surface-variant">Support</div>
</div>
</section>
</main>
    </div>
  );
}