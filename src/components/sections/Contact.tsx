"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, CheckCircle } from "lucide-react";
import { companyInfo } from "@/data/properties";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/shared/Reveal";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container mx-auto">
        <SectionHeading
          label="Get In Touch"
          title="Contact Our Team"
          description="Ready to find your perfect property? Reach out for a complimentary consultation."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          <Reveal direction="left">
            <div className="glass-card p-8 h-full">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <CheckCircle className="w-16 h-16 text-gold mb-4" />
                    <h3 className="font-display text-2xl text-foreground">Message Sent!</h3>
                    <p className="text-muted-foreground mt-2">
                      We&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" required placeholder="Your name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" type="tel" required placeholder="+91 XXXXX XXXXX" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" required placeholder="you@email.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="interest">I&apos;m interested in</Label>
                      <Input id="interest" placeholder="Buying, selling, renting..." />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea id="message" required placeholder="Tell us about your requirements..." />
                    </div>
                    <Button type="submit" className="w-full" size="lg" disabled={loading}>
                      {loading ? "Sending..." : "Send Message"}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div className="space-y-6">
              <div className="glass-card p-6 space-y-5">
                {[
                  { icon: MapPin, text: companyInfo.address },
                  { icon: Phone, text: companyInfo.phone, href: `tel:${companyInfo.phoneLink}` },
                  { icon: Mail, text: companyInfo.email, href: `mailto:${companyInfo.email}` },
                  { icon: Clock, text: companyInfo.hours },
                ].map(({ icon: Icon, text, href }, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-gold" />
                    </div>
                    {href ? (
                      <a href={href} className="text-muted-foreground hover:text-gold transition-colors text-sm leading-relaxed">
                        {text}
                      </a>
                    ) : (
                      <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="rounded-2xl overflow-hidden h-[300px] border border-border">
                <iframe
                  src={companyInfo.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="THE REAL ESTATE CORNER location"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
