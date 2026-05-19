"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-16 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 grid-texture" />
      <div className="absolute inset-0 spotlight" />

      {/* Floating accent orb - very subtle */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-accent/[0.02] rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          {/* Left content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/20 bg-accent/5 text-sm text-accent mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Accepting new projects
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-bold tracking-tight leading-[1.08]"
            >
              I build digital products that{" "}
              <span className="gradient-text">grow your business</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-7 text-lg text-muted max-w-lg leading-relaxed"
            >
              AI-powered tools, custom software, and modern websites — designed
              to save you time, win more customers, and scale without the
              overhead.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <a
                href="#contact"
                className="px-7 py-3.5 bg-accent text-black font-medium rounded-full hover:bg-accent-hover transition-all duration-300 text-sm hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:scale-[1.02]"
              >
                Book a Free Strategy Call
              </a>
              <a
                href="#work"
                className="px-7 py-3.5 text-sm text-muted hover:text-foreground border border-card-border rounded-full hover:border-accent/20 transition-all duration-300"
              >
                View Case Studies
              </a>
            </motion.div>

            {/* Trust line */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="mt-12 text-xs text-muted/60 uppercase tracking-wider"
            >
              Trusted by growing businesses across industries
            </motion.p>
          </div>

          {/* Right - Floating product mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="hidden lg:block relative"
          >
            <div className="relative">
              {/* Main dashboard card */}
              <div className="premium-card rounded-2xl p-6 border border-card-border">
                {/* Dashboard header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-accent/60" />
                    <span className="text-sm font-medium text-muted">Analytics Dashboard</span>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-card-border" />
                    <div className="w-2.5 h-2.5 rounded-full bg-card-border" />
                    <div className="w-2.5 h-2.5 rounded-full bg-card-border" />
                  </div>
                </div>

                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { label: "Revenue", value: "$24.5k", change: "+22%" },
                    { label: "Customers", value: "1,240", change: "+18%" },
                    { label: "Conversion", value: "4.2%", change: "+0.8%" },
                  ].map((m) => (
                    <div key={m.label} className="p-3 rounded-xl bg-background/60 border border-card-border">
                      <p className="text-[10px] text-muted uppercase tracking-wider">{m.label}</p>
                      <p className="text-lg font-semibold mt-1">{m.value}</p>
                      <p className="text-[10px] text-accent font-medium">{m.change}</p>
                    </div>
                  ))}
                </div>

                {/* Chart placeholder */}
                <div className="h-32 rounded-xl bg-background/40 border border-card-border flex items-end p-4 gap-1.5">
                  {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm bg-accent/20 hover:bg-accent/40 transition-colors"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Floating notification card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 premium-card rounded-xl p-3 border border-card-border shadow-2xl"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium">New lead captured</p>
                    <p className="text-[10px] text-muted">via AI chatbot • 2m ago</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating AI badge */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-3 -left-3 premium-card rounded-xl p-3 border border-card-border shadow-2xl"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-medium">AI Automation</p>
                    <p className="text-[9px] text-accent">Active</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-20 pt-8 border-t border-card-border"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {[
              { value: "5+", label: "Businesses Scaled" },
              { value: "100%", label: "Client Retention" },
              { value: "2x", label: "Avg. Revenue Growth" },
              { value: "<24h", label: "Response Time" },
            ].map((stat) => (
              <div key={stat.label} className="group cursor-default">
                <p className="text-3xl md:text-4xl font-bold text-foreground group-hover:text-accent transition-colors duration-500">
                  {stat.value}
                </p>
                <p className="text-sm text-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
