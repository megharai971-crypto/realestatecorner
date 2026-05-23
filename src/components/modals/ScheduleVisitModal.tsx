"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle } from "lucide-react";

interface ScheduleVisitModalProps {
  trigger: React.ReactNode;
  propertyTitle?: string;
}

export function ScheduleVisitModal({
  trigger,
  propertyTitle,
}: ScheduleVisitModalProps) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setOpen(false);
    }, 2500);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md bg-charcoal border-white/10">
        <DialogHeader>
          <DialogTitle className="text-white font-display text-xl">
            Schedule Site Visit
          </DialogTitle>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.1 }}
              >
                <CheckCircle className="w-16 h-16 text-gold mx-auto mb-4" />
              </motion.div>
              <h3 className="text-xl font-display text-white">Visit Scheduled!</h3>
              <p className="text-muted-foreground mt-2 text-sm">
                Our team will contact you within 24 hours to confirm your appointment.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {propertyTitle && (
                <p className="text-sm text-gold">Property: {propertyTitle}</p>
              )}
              <div className="space-y-2">
                <Label htmlFor="visit-name" className="text-white/80">
                  Full Name
                </Label>
                <Input
                  id="visit-name"
                  required
                  placeholder="Your name"
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="visit-phone" className="text-white/80">
                  Phone Number
                </Label>
                <Input
                  id="visit-phone"
                  type="tel"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="visit-date" className="text-white/80">
                  Preferred Date
                </Label>
                <Input
                  id="visit-date"
                  type="date"
                  required
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="visit-notes" className="text-white/80">
                  Additional Notes
                </Label>
                <Textarea
                  id="visit-notes"
                  placeholder="Any specific requirements..."
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Scheduling..." : "Confirm Visit"}
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
