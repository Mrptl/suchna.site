"use client";

import { useState } from "react";

interface FAQItemProps {
  question: string;
  answer: string;
}

export default function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${open ? "border-primary/30" : "hover:border-outline-variant/50"}`}
    >
      <button
        className="w-full flex items-center justify-between p-6 text-left gap-4"
        onClick={() => setOpen(!open)}
      >
        <span className="font-headline font-bold text-white text-base">{question}</span>
        <span
          className={`material-symbols-outlined text-primary flex-shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          expand_more
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <p className="px-6 pb-6 text-on-surface-variant text-sm leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}
