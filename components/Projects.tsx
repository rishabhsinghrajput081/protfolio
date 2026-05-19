"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const projects = [
  {
    title: "AI-Powered Customer Support",
    client: "ServicePro Solutions",
    industry: "Home Services",
    description:
      "Built an AI chatbot that handles 80% of customer inquiries, books appointments, and qualifies leads automatically — freeing up the team to focus on actual service delivery.",
    metrics: [
      { label: "Support tickets reduced", value: "80%" },
      { label: "Hours saved weekly", value: "15+" },
      { label: "Lead conversion", value: "+35%" },
    ],
    tags: ["AI Chatbot", "Automation", "Lead Gen"],
  },
  {
    title: "E-Commerce Platform Launch",
    client: "Urban Thread Boutique",
    industry: "Retail / Fashion",
    description:
      "Took a local boutique from foot traffic only to nationwide online sales. Custom storefront with inventory sync, automated fulfillment, and a loyalty program that drives repeat purchases.",
    metrics: [
      { label: "Monthly revenue", value: "3x" },
      { label: "Online orders/month", value: "200+" },
      { label: "Return customer rate", value: "42%" },
    ],
    tags: ["E-Commerce", "Payments", "Inventory"],
  },
  {
    title: "Operations Dashboard",
    client: "GreenLeaf Landscaping",
    industry: "Field Services",
    description:
      "Replaced spreadsheets and whiteboards with a real-time dashboard. Crew scheduling, job tracking, invoicing, and client communication — all in one place.",
    metrics: [
      { label: "Scheduling conflicts", value: "Zero" },
      { label: "Invoice time", value: "-70%" },
      { label: "Jobs completed/week", value: "+40%" },
    ],
    tags: ["Dashboard", "Scheduling", "Custom Software"],
  },
];

export default function Projects() {
  return (
    <section id="work" className="relative py-28 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-texture" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <p className="text-sm text-accent font-medium mb-3 tracking-wide uppercase">
                Case Studies
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                Real results for real businesses
              </h2>
            </div>
            <p className="text-sm text-muted max-w-xs md:text-right">
              Every project is measured by business impact — not just pixels.
            </p>
          </div>
        </AnimatedSection>

        {/* Projects */}
        <div className="space-y-6">
          {projects.map((project, i) => (
            <AnimatedSection key={project.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.3 }}
                className="premium-card rounded-2xl p-8 md:p-10"
              >
                {/* Top row */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-1 rounded-full border border-accent/10">
                        {project.industry}
                      </span>
                      <span className="text-xs text-muted">{project.client}</span>
                    </div>
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2.5 py-1 rounded-full border border-card-border text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted leading-relaxed mb-8 max-w-3xl">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 md:gap-6">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-4 rounded-xl bg-background/60 border border-card-border"
                    >
                      <p className="text-2xl md:text-3xl font-bold text-accent">
                        {metric.value}
                      </p>
                      <p className="text-xs text-muted mt-1">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
