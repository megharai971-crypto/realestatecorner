"use client";

import Image from "next/image";
import { companyInfo } from "@/data/properties";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { Award, Users, Star } from "lucide-react";

const stats = [
  { label: "Properties Sold", value: companyInfo.stats.propertiesSold, suffix: "+" },
  { label: "Happy Clients", value: companyInfo.stats.happyClients, suffix: "+" },
  { label: "Years Experience", value: companyInfo.stats.yearsExperience, suffix: "" },
  { label: "Projects Managed", value: companyInfo.stats.projectsManaged, suffix: "+" },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-background relative overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal direction="left">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
                alt="THE REAL ESTATE CORNER office"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 glass-dark rounded-xl p-4">
                <div className="flex items-center gap-2 text-gold mb-1">
                  <Star className="w-5 h-5 fill-gold" />
                  <Star className="w-5 h-5 fill-gold" />
                  <Star className="w-5 h-5 fill-gold" />
                  <Star className="w-5 h-5 fill-gold" />
                  <Star className="w-5 h-5 fill-gold" />
                </div>
                <p className="text-white text-sm font-medium">5-Star Reputation in Guwahati</p>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              label="About Us"
              title="Trusted Real Estate Expertise in Guwahati"
              description=""
              align="left"
            />
            <Reveal delay={0.1}>
              <p className="text-muted-foreground leading-relaxed mb-6">
                THE REAL ESTATE CORNER has established itself as Guwahati&apos;s most
                trusted name in premium property transactions. From luxury villas
                overlooking the Brahmaputra to prime commercial spaces on GS Road,
                we curate exceptional properties and deliver an experience worthy of
                your aspirations.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our team combines deep local market knowledge with international
                standards of service. Whether you&apos;re buying your dream home, leasing
                a corporate office, or building a real estate portfolio, we provide
                transparent guidance, legal support, and personalised attention at
                every step.
              </p>
            </Reveal>

            <div className="flex flex-wrap gap-6 mb-10">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-gold" />
                <div>
                  <p className="font-semibold text-foreground">Award Winning</p>
                  <p className="text-sm text-muted-foreground">Industry recognition</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-8 h-8 text-gold" />
                <div>
                  <p className="font-semibold text-foreground">Client First</p>
                  <p className="text-sm text-muted-foreground">Your success is ours</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={0.2 + i * 0.1}>
                  <div className="glass-card p-6 text-center">
                    <p className="text-3xl md:text-4xl font-display font-semibold text-gold">
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
