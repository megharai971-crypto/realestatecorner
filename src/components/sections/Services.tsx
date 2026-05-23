"use client";

import {
  Home,
  TrendingUp,
  Key,
  Building2,
  Shield,
  Briefcase,
  Hammer,
  LucideIcon,
} from "lucide-react";
import { services } from "@/data/properties";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { motion } from "framer-motion";

const iconMap: Record<string, LucideIcon> = {
  Home,
  TrendingUp,
  Key,
  Building2,
  Shield,
  Briefcase,
  Hammer,
};

export function Services() {
  return (
    <section id="services" className="section-padding bg-charcoal-dark relative">
      <div className="container mx-auto">
        <SectionHeading
          label="What We Offer"
          title="Premium Real Estate Services"
          description="Comprehensive solutions for buyers, sellers, investors, and businesses — delivered with white-glove professionalism."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Home;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="glass-card p-8 group cursor-default transition-all duration-500 hover:border-gold/40 hover:shadow-gold"
              >
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <Icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-display text-xl text-white mb-3 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
