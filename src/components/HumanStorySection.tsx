export default function HumanStorySection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* Right side: image/visual - shown first on mobile */}
        <div className="relative order-first lg:order-last flex justify-center pop-in">
          <div className="relative w-full max-w-sm">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-tertiary/20 rounded-3xl blur-2xl opacity-60" />
            <div className="glass-card relative rounded-3xl p-8 border border-primary/15">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-t-3xl" />
              
              {/* Founder card mockup */}
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-tertiary mx-auto mb-4 flex items-center justify-center text-3xl font-headline font-bold text-on-primary">
                  S
                </div>
                <h3 className="font-headline font-bold text-white text-lg">Suchna Tech & Solutions</h3>
                <p className="text-on-surface-variant text-sm mt-1 flex items-center justify-center gap-1.5">
                  Founded in Halol, Gujarat, India
                  <svg className="w-4 h-3 rounded-[1px] inline-block mb-0.5" viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg">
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
                </p>
                <div className="mt-6 space-y-3 text-left">
                  {[
                    { icon: "architecture", text: "High-end digital atelier" },
                    { icon: "precision_manufacturing", text: "Structural excellence & rigor" },
                    { icon: "psychology", text: "AI-first approach" },
                    { icon: "stacked_line_chart", text: "Scalable legacy platforms" },
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary text-base" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                      <span className="text-on-surface-variant text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Left side: text story */}
        <div className="order-last lg:order-first reveal-up">
          <span className="text-primary font-label text-xs font-bold tracking-[0.3em] uppercase">Our Genesis</span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold mt-4 text-white leading-tight">
            Architecting the<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary italic">Digital Future.</span>
          </h2>
          <div className="space-y-4 mt-6 text-on-surface-variant text-base leading-relaxed">
            <p>
              Born from the intersection of human ingenuity and machine precision, Suchna Tech & Solutions is a high-end digital atelier dedicated to building the monoliths of tomorrow.
            </p>
            <p>
              We don&apos;t just build software — we engineer legacy platforms. Our purpose is to bridge the gap between raw data and meaningful impact, transforming complex problems into elegant, scalable digital realities.
            </p>
            <p>
              Through structural excellence and aesthetic rigor, we deliver precision-engineered solutions with an AI-first approach — ensuring your digital assets remain future-proof.
            </p>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-container-high border border-outline-variant/20 rounded-full w-fit">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold tracking-[0.2em] text-on-surface-variant uppercase font-label">Available for &nbsp;<span className="text-primary">Next-Gen Projects</span></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
