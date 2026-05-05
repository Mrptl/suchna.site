"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  numeral: string;
}

const stats: Stat[] = [
  { value: 15, suffix: "+", label: "Projects Delivered", numeral: "I." },
  { value: 20, suffix: "+", label: "Clients Served", numeral: "II." },
  { value: 6, suffix: "+", label: "Months Operation", numeral: "III." },
  { value: 90, suffix: "%", label: "Satisfaction Rate", numeral: "IV." },
];

function AnimatedCounter({ value, suffix, duration = 2000 }: { value: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, value, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="py-20 bg-surface-container-low relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-tertiary/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-14 reveal-up">
          <span className="text-primary font-label text-xs font-bold tracking-[0.3em] uppercase">By The Numbers</span>
          <h2 className="font-headline text-3xl md:text-4xl font-bold mt-3 text-white">
            Proven Impact. <span className="text-primary">Real Results.</span>
          </h2>
          <p className="text-on-surface-variant mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            We don&apos;t measure success by lines of code — we measure it by the growth we unlock for our clients.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`glass-card p-6 flex flex-col justify-between h-48 rounded-2xl group hover:border-primary/40 transition-all duration-500 hover:bg-surface-container-high relative pop-in ${i === 1 ? "delay-100" : i === 2 ? "delay-200" : i === 3 ? "delay-300" : ""
                }`}
            >
              <div className="flex justify-between items-start w-full">
                <span className="text-on-surface-variant text-sm font-label font-bold">{stat.numeral}</span>
                <span className="text-on-surface-variant text-[10px] font-label uppercase tracking-widest">{stat.label}</span>
              </div>
              <div className="mt-auto flex justify-between items-end w-full">
                <div className="font-headline text-4xl lg:text-5xl font-light text-white">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors duration-300">north_east</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
