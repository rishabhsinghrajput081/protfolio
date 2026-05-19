"use client";

import AnimatedSection from "./AnimatedSection";

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-16 items-start">
          {/* Left */}
          <AnimatedSection>
            <p className="text-sm text-accent font-medium mb-3 tracking-wide uppercase">
              About
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8 leading-tight">
              I&apos;m the tech partner your business has been looking for.
            </h2>
            <div className="space-y-5 text-muted leading-relaxed">
              <p>
                I&apos;m Rishabh Singh Rajput — a software developer who
                builds modern digital products for growing businesses.
              </p>
              <p>
                By day, I work at{" "}
                <span className="text-foreground font-medium">TechInsight</span>{" "}
                building enterprise-grade software. That same level of quality,
                security, and performance goes into every project I take on.
              </p>
              <p>
                I don&apos;t speak in code — I speak in business outcomes. Every
                conversation starts with your goals, and every decision is tied
                to growing your revenue, saving your time, or improving your
                customer experience.
              </p>
            </div>
          </AnimatedSection>

          {/* Right */}
          <AnimatedSection delay={0.15}>
            <div className="space-y-3">
              <h3 className="text-lg font-semibold mb-4">
                Why businesses choose to work with me
              </h3>
              {[
                {
                  title: "Business-first thinking",
                  desc: "I don't build for the sake of building. Every feature ties back to a business goal — more revenue, less overhead, better customer experience.",
                },
                {
                  title: "AI-native approach",
                  desc: "I integrate AI where it creates real value — chatbots, automation, smart recommendations — giving you an edge over competitors still doing things manually.",
                },
                {
                  title: "You own everything",
                  desc: "No vendor lock-in, no proprietary platforms, no surprise monthly fees. You own your code, your data, and your domain.",
                },
                {
                  title: "Long-term partnership",
                  desc: "I don't disappear after launch. I'm here for updates, new features, and strategic advice as your business evolves.",
                },
              ].map((item, i) => (
                <div
                  key={item.title}
                  className="premium-card p-5 rounded-xl group cursor-default"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-accent text-sm font-mono mt-0.5">
                      0{i + 1}
                    </span>
                    <div>
                      <h4 className="font-medium mb-1 group-hover:text-accent transition-colors duration-300">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
