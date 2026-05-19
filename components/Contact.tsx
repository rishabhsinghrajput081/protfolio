"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="premium-card rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            {/* Subtle grid inside */}
            <div className="absolute inset-0 grid-texture opacity-50" />

            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/20 bg-accent/5 text-sm text-accent mb-8"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Available for new projects
              </motion.div>

              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto leading-tight">
                Ready to build something that{" "}
                <span className="gradient-text">actually works?</span>
              </h2>

              <p className="mt-6 text-muted text-lg max-w-xl mx-auto leading-relaxed">
                Let&apos;s have a conversation about your business. I&apos;ll
                give you honest advice on what would work — no pressure, no
                sales pitch.
              </p>

              {/* CTA */}
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="mailto:rishabhsinghrajput081@gmail.com"
                  className="px-8 py-4 bg-accent text-black font-medium rounded-full hover:bg-accent-hover transition-all duration-300 text-sm hover:shadow-[0_0_40px_rgba(34,197,94,0.3)] hover:scale-[1.03]"
                >
                  Book a Free Strategy Call →
                </a>
              </div>

              {/* Trust points */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-muted">
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Free 30-min consultation
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  No commitment required
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Response within 24 hours
                </span>
              </div>

              {/* Email */}
              <p className="mt-8 text-sm text-muted">
                or email directly at{" "}
                <a
                  href="mailto:rishabhsinghrajput081@gmail.com"
                  className="text-foreground hover:text-accent transition-colors font-medium"
                >
                  rishabhsinghrajput081@gmail.com
                </a>
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Rishabh<span className="text-accent">.</span></span>
            <span className="text-xs text-muted">© {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted hover:text-foreground transition-colors duration-300"
            >
              LinkedIn
            </a>
            <a
              href="mailto:rishabhsinghrajput081@gmail.com"
              className="text-sm text-muted hover:text-foreground transition-colors duration-300"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
