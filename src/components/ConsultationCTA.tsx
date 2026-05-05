export default function ConsultationCTA() {
  return (
    <section className="py-28 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 bg-surface-container" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-primary/8 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-tertiary/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-8 relative z-10 text-center">
        {/* Pill badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface-container-high border border-primary/20 rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase font-label">Currently Accepting Projects</span>
        </div>

        <h2 className="font-headline text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white leading-tight">
          Let&apos;s Build Your<br />
          <span className="text-primary italic">Digital Legacy.</span>
        </h2>

        <p className="text-on-surface-variant text-lg leading-relaxed max-w-2xl mx-auto mt-6">
          Book a free 30-minute strategy call. We&apos;ll analyse your business, identify the biggest digital opportunities, and send you a clear, no-obligation proposal within 24 hours.
        </p>

        {/* Value props */}
        <div className="flex flex-wrap justify-center gap-6 mt-10 mb-10">
          {[
            { icon: "schedule", text: "30-min Free Strategy Call" },
            { icon: "description", text: "Proposal in 24 Hours" },
            { icon: "lock", text: "No Obligation, Ever" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-on-surface-variant text-sm">
              <span className="material-symbols-outlined text-primary text-base" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
              {item.text}
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:hello@suchnatech.com"
            className="group px-10 py-5 bg-primary text-on-primary rounded-xl font-extrabold text-lg hover:shadow-[0_0_50px_rgba(129,236,255,0.5)] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_month</span>
            Book Your Free Call
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </a>
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-5 glass-card border border-primary/20 text-on-surface rounded-xl font-bold text-lg hover:border-primary/50 transition-all duration-300 flex items-center justify-center gap-3"
          >
            <span className="text-xl">💬</span>
            Chat on WhatsApp
          </a>
        </div>

        <p className="mt-8 text-on-surface-variant font-label text-xs uppercase tracking-widest opacity-50">
          No spam. No hard-selling. Just honest advice.
        </p>
      </div>
    </section>
  );
}
