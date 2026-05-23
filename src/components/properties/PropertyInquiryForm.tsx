"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface PropertyInquiryFormProps {
  propertyTitle: string;
}

export function PropertyInquiryForm({ propertyTitle }: PropertyInquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="glass-card p-8 sticky top-28">
      <h3 className="font-display text-xl text-foreground mb-2">Property Inquiry</h3>
      <p className="text-sm text-muted-foreground mb-6">
        Interested in <span className="text-gold">{propertyTitle}</span>? Send us your details.
      </p>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-8 text-center"
          >
            <CheckCircle className="w-14 h-14 text-gold mx-auto mb-4" />
            <h4 className="font-display text-lg text-foreground">Inquiry Sent!</h4>
            <p className="text-sm text-muted-foreground mt-2">
              Our agent will contact you shortly.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="inq-name">Full Name</Label>
              <Input id="inq-name" required placeholder="Your name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="inq-phone">Phone</Label>
              <Input id="inq-phone" type="tel" required placeholder="+91 XXXXX XXXXX" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="inq-email">Email</Label>
              <Input id="inq-email" type="email" placeholder="you@email.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="inq-message">Message</Label>
              <Textarea
                id="inq-message"
                placeholder="I'd like to schedule a viewing..."
                defaultValue={`I'm interested in ${propertyTitle}.`}
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Sending..." : "Send Inquiry"}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
