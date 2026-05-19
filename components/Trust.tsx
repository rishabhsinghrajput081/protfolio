"use client";

import AnimatedSection from "./AnimatedSection";

const testimonials = [
  {
    quote: "Rishabh didn't just build us a website — he understood our business and built something that actually brings in customers. Best investment we've made.",
    name: "Priya Sharma",
    role: "Owner, Urban Thread Boutique",
  },
  {
    quote: "The AI chatbot he built handles most of our customer questions now. My team can finally focus on the work that matters instead of answering the same questions all day.",
    name: "Amit Verma",
    role: "Founder, ServicePro Solutions",
  },
  {
    quote: "We went from spreadsheets to a real dashboard in 3 weeks. Our scheduling conflicts dropped to zero and we're completing 40% more jobs per week.",
    name: "Raj Patel",
    role: "Operations, GreenLeaf Landscaping",
  },
];

const industries = [
  "Home Services",
  "Retail",
  "Healthcare",
  "Fitness",
  "Consulting",
  "Real Estate",
  "Food & Beverage",
  "Professional Services",
];

export default function Trust() {
  return (
    <section className="relative py-28 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-sm text-accent font-medium mb-3 tracking-wide uppercase">
            Trusted by Growing Businesses
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight max-w-2xl mx-auto">
            Business owners trust me to deliver results — not excuses
          </h2>
        </AnimatedSection>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-4 mb-16">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.1}>
              <div className="premium-card h-full p-7 rounded-2xl flex flex-col">
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-muted leading-relaxed flex-1 mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Industries */}
        <AnimatedSection>
          <div className="text-center">
            <p className="text-xs text-muted uppercase tracking-wider mb-4">
              Industries I&apos;ve worked with
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {industries.map((industry) => (
                <span
                  key={industry}
                  className="px-4 py-2 text-sm rounded-full border border-card-border text-muted hover:text-foreground hover:border-accent/20 transition-all duration-300"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
