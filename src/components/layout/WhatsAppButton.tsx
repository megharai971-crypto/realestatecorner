"use client";

import { MessageCircle } from "lucide-react";
import { companyInfo } from "@/data/properties";
import { motion } from "framer-motion";

export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello! I'm interested in your real estate services in Guwahati."
  );
  const url = `https://wa.me/${companyInfo.whatsapp}?text=${message}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2.5, type: "spring" }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-24 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl transition-shadow"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </motion.a>
  );
}
