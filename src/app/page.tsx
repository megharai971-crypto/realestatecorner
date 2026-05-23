import { Hero } from "@/components/sections/Hero";
import { FeaturedProperties } from "@/components/sections/FeaturedProperties";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { PageTransition } from "@/components/providers/PageTransition";

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <FeaturedProperties />
      <Services />
      <About />
      <Testimonials />
      <Contact />
    </PageTransition>
  );
}
