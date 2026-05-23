"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Search, MapPin, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [searchType, setSearchType] = useState("buy");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchType) params.set("type", searchType);
    if (location) params.set("location", location);
    if (budget) params.set("budget", budget);
    window.location.href = `/properties?${params.toString()}`;
  };

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt="Luxury property in Guwahati"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-luxury-gradient" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-40"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-gold text-sm font-semibold uppercase tracking-[0.25em] mb-6"
          >
            Guwahati&apos;s Premier Real Estate
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="heading-display text-white"
          >
            Find Your Perfect Property in{" "}
            <span className="text-gradient-gold">Guwahati</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed"
          >
            Luxury homes, commercial spaces, rentals, and investments tailored
            for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          >
            <Button asChild size="xl">
              <Link href="/#properties">Explore Properties</Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10 hover:text-white">
              <Link href="/#contact">Contact Us</Link>
            </Button>
          </motion.div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          onSubmit={handleSearch}
          className="mt-16 max-w-5xl mx-auto glass-dark rounded-2xl p-4 md:p-6 shadow-luxury"
        >
          <div className="flex flex-wrap gap-2 mb-4">
            {(["buy", "rent", "commercial"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSearchType(type)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                  searchType === type
                    ? "bg-gold text-charcoal-dark"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                {type === "commercial" ? "Commercial" : type}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="md:col-span-1 relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold z-10" />
              <Input
                placeholder="Location in Guwahati"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/40"
              />
            </div>
            <div className="md:col-span-1">
              <Select value={budget} onValueChange={setBudget}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <div className="flex items-center gap-2">
                    <IndianRupee className="w-4 h-4 text-gold" />
                    <SelectValue placeholder="Budget" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="under-50">Under ₹50 Lakh</SelectItem>
                  <SelectItem value="50-1cr">₹50 L – ₹1 Cr</SelectItem>
                  <SelectItem value="1-3cr">₹1 Cr – ₹3 Cr</SelectItem>
                  <SelectItem value="3-5cr">₹3 Cr – ₹5 Cr</SelectItem>
                  <SelectItem value="above-5">Above ₹5 Cr</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-2">
              <Button type="submit" className="w-full h-11 gap-2">
                <Search className="w-5 h-5" />
                Search Properties
              </Button>
            </div>
          </div>
        </motion.form>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 rounded-full bg-gold"
          />
        </div>
      </motion.div>
    </section>
  );
}
