const steps = [
  {
    number: "01",
    title: "Discover",
    description: "We dive deep into your business goals, target audience, and challenges. A thorough discovery call becomes the blueprint for everything we build.",
    icon: "search",
    color: "text-primary",
    glow: "rgba(129,236,255,0.1)",
  },
  {
    number: "02",
    title: "Design",
    description: "Our designers craft pixel-perfect, user-centric interfaces tailored to your brand. Every screen is reviewed and approved by you before development begins.",
    icon: "palette",
    color: "text-tertiary",
    glow: "rgba(166,140,255,0.1)",
  },
  {
    number: "03",
    title: "Develop",
    description: "Our engineers build your solution using modern frameworks, cloud infrastructure, and AI integrations. Clean code. Fast performance. Zero shortcuts.",
    icon: "code",
    color: "text-primary",
    glow: "rgba(129,236,255,0.1)",
  },
  {
    number: "04",
    title: "Deploy & Support",
    description: "We launch, monitor, and maintain. You get a dedicated support channel, performance reports, and a team that's always one message away.",
    icon: "rocket_launch",
    color: "text-tertiary",
    glow: "rgba(166,140,255,0.1)",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-24 bg-surface-container-low relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="text-center mb-16 reveal-up">
          <span className="text-primary font-label text-xs font-bold tracking-[0.3em] uppercase">How We Work</span>
          <h2 className="font-headline text-4xl md:text-5xl font-medium mt-4 text-white">
            Our <span className="text-primary">4-Step</span> Process
          </h2>
          <p className="text-on-surface-variant mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            Transparent. Collaborative. Accountable. From your first call to go-live — you&apos;re never left in the dark.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Connector line (desktop only) */}
          <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-[1px] bg-gradient-to-r from-primary/20 via-primary/60 to-primary/20 z-0" />

          {steps.map((step, i) => (
            <div
              key={i}
              className={`group relative glass-card p-8 rounded-2xl hover:border-primary/40 transition-all duration-500 z-10 pop-in ${
                i === 1 ? "delay-100" : i === 2 ? "delay-200" : i === 3 ? "delay-300" : ""
              }`}
              style={{ boxShadow: `0 20px 40px ${step.glow}` }}
            >
              {/* Step number badge */}
              <div className={`w-12 h-12 rounded-full bg-surface-container-highest border border-outline-variant/30 flex items-center justify-center mb-6 group-hover:border-primary/60 transition-colors`}>
                <span className={`font-headline font-bold text-sm ${step.color}`}>{step.number}</span>
              </div>

              <span
                className={`material-symbols-outlined ${step.color} text-3xl mb-4 block group-hover:scale-110 transition-transform duration-300`}
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {step.icon}
              </span>

              <h3 className="font-headline text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
