const faqs = [
  {
    q: "How long does a typical project take?",
    a: "A standard website or web app takes 2–4 weeks. Complex AI integrations or SaaS platforms are 4–8 weeks. We give you a precise timeline after the discovery call.",
  },
  {
    q: "Do you work with small or local businesses?",
    a: "Absolutely. We specialize in working with local businesses, regional enterprises, and Indian startups. We offer scalable solutions that fit your budget and growth stage.",
  },
  {
    q: "Will my data be secure?",
    a: "Yes. We follow industry-standard security practices — encrypted databases, secure authentication, and regular audits. Your data never leaves Indian servers unless you choose otherwise.",
  },
  {
    q: "Do you provide post-launch support?",
    a: "Every project includes a 30-day post-launch support window. We also offer affordable monthly maintenance and support retainers for ongoing peace of mind.",
  },
  {
    q: "Can you build GST-compliant invoicing and billing?",
    a: "Yes! We build GST-ready invoicing, billing dashboards, and e-way bill systems as part of our India-first approach. No need to juggle multiple tools.",
  },
];

import FAQItem from "@/components/FAQItem";

export default function FAQSection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-label text-xs font-bold tracking-[0.3em] uppercase">FAQ</span>
          <h2 className="font-headline text-4xl md:text-5xl font-medium mt-4 text-white">
            Got <span className="text-primary">Questions?</span>
          </h2>
          <p className="text-on-surface-variant mt-4 text-sm leading-relaxed">
            We believe in complete transparency. Here are answers to the most common questions we get.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.q} answer={faq.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
