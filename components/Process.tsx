"use client";

import AnimatedSection from "./AnimatedSection";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "A quick call to understand your business, goals, and challenges. No commitment — just an honest conversation about what's possible.",
    duration: "30 min call",
  },
  {
    number: "02",
    title: "Strategy",
    description: "I map out the solution — what we'll build, the timeline, and exact costs. You'll know exactly what to expect before we start.",
    duration: "2-3 days",
  },
  {
    number: "03",
    title: "Design & Build",
    description: "I build in weekly sprints. You see real progress every week and give feedback. No black boxes, no surprises at the end.",
    duration: "2-6 weeks",
  },
  {
    number: "04",
    title: "Launch",
    description: "We go live together. I handle all the technical details — hosting, domains, performance. You just watch it work.",
    duration: "1-2 days",
  },
  {
    number: "05",
    title: "Grow",
    description: "I stick around for ongoing support, updates, and new features. As your business grows, your software grows with it.",
    duration: "Ongoing",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-28 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection className="max-w-2xl mb-16">
          <p className="text-sm text-accent font-medium mb-3 tracking-wide uppercase">
            Process
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            From idea to launch — without the stress
          </h2>
          <p className="mt-5 text-muted text-lg leading-relaxed">
            I keep things simple and transparent. You&apos;ll always know
            what&apos;s happening, what&apos;s next, and what it costs.
          </p>
        </AnimatedSection>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-px bg-gradient-to-b from-accent/20 via-card-border to-transparent hidden md:block" />

          <div className="space-y-2">
            {steps.map((step, i) => (
              <AnimatedSection key={step.number} delay={i * 0.1}>
                <div className="group flex gap-6 md:gap-8 items-start p-6 rounded-2xl hover:bg-card-bg/50 transition-all duration-500">
                  {/* Number circle */}
                  <div className="relative shrink-0">
                    <div className="w-12 h-12 rounded-full border border-card-border bg-background flex items-center justify-center group-hover:border-accent/30 group-hover:bg-accent/5 transition-all duration-500">
                      <span className="text-sm font-semibold text-muted group-hover:text-accent transition-colors duration-300">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold group-hover:text-accent transition-colors duration-300">
                        {step.title}
                      </h3>
                      <span className="text-[10px] text-muted bg-card-bg px-2.5 py-0.5 rounded-full border border-card-border">
                        {step.duration}
                      </span>
                    </div>
                    <p className="text-sm text-muted leading-relaxed max-w-xl">
                      {step.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>

      {/* Section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
