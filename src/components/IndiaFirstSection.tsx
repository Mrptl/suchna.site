const differentiators = [
  {
    icon: "currency_rupee",
    title: "Indian Market Expertise",
    description: "We understand GST compliance, UPI payment gateways, local regulations, and the unique needs of Indian businesses — from Tier-1 metros to Tier-2 cities.",
  },
  {
    icon: "language",
    title: "Bilingual by Design",
    description: "We build platforms that speak India's language — literally. Multi-language support (Hindi + English) available for broader audience reach.",
  },
  {
    icon: "support_agent",
    title: "Local Support, No Time Zone Issues",
    description: "Unlike foreign agencies, we're in your timezone, speak your language, and understand your culture. Same-day responses, always.",
  },
  {
    icon: "verified",
    title: "End-to-End Ownership",
    description: "From domain, hosting, and payments to GST and compliance — we handle it all so you can focus on growing your business.",
  },
];

export default function IndiaFirstSection() {
  return (
    <section className="py-24 bg-surface-container relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left text */}
        <div className="slide-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface-container-high border border-outline-variant/20 rounded-full mb-6">
            <svg className="w-5 h-4 rounded-[2px]" viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg">
              <path fill="#FF9933" d="M0 0h640v160H0z"/>
              <path fill="#fff" d="M0 160h640v160H0z"/>
              <path fill="#138808" d="M0 320h640v160H0z"/>
              <g transform="translate(320 240) scale(1.06667)">
                <circle r="20" fill="none" stroke="#000080" strokeWidth="1"/>
                <circle r="17.5" fill="#000080"/>
                <circle r="3.5" fill="#fff"/>
                <g fill="#000080">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <path key={i} transform={`rotate(${i * 15})`} d="M0-20l2 2v3.6l-2 2-2-2v-3.6z"/>
                  ))}
                </g>
              </g>
            </svg>
            <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase font-label">India-First Agency</span>
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-white leading-tight">
            Built for India.<br />
            <span className="text-primary italic">Ready for the World.</span>
          </h2>
          <p className="text-on-surface-variant mt-6 text-base leading-relaxed max-w-md">
            Global agencies don&apos;t understand the nuances of Indian business. We do. We&apos;ve built systems for local traders, regional enterprises, and growing startups across Gujarat and beyond.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {["GST-Ready Systems", "UPI Integration", "Hindi + English", "Tier-2 City Experts"].map((tag) => (
              <span key={tag} className="px-4 py-2 bg-surface-container-high border border-outline-variant/20 rounded-full text-xs text-on-surface-variant font-label tracking-wide">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {differentiators.map((item, i) => (
            <div 
              key={i} 
              className={`glass-card p-6 rounded-2xl hover:border-primary/30 transition-all duration-300 group pop-in ${
                i === 1 ? "delay-100" : i === 2 ? "delay-200" : i === 3 ? "delay-300" : ""
              }`}
            >
              <span
                className="material-symbols-outlined text-primary text-2xl mb-3 block group-hover:scale-110 transition-transform"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {item.icon}
              </span>
              <h3 className="font-headline font-bold text-white text-base mb-2">{item.title}</h3>
              <p className="text-on-surface-variant text-xs leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
