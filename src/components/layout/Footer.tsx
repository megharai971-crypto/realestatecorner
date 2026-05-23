import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import { companyInfo, services } from "@/data/properties";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/#properties", label: "Properties" },
  { href: "/#about", label: "About Us" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-charcoal-dark border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="inline-block">
              <span className="font-display text-xl font-semibold text-white">
                THE REAL ESTATE
              </span>
              <span className="block text-gold text-xs tracking-[0.35em]">
                CORNER
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Guwahati&apos;s trusted partner for luxury homes, commercial spaces,
              and premium real estate investments across Assam.
            </p>
            <div className="flex gap-3 mt-6">
              {[
                { icon: Facebook, href: companyInfo.social.facebook },
                { icon: Instagram, href: companyInfo.social.instagram },
                { icon: Linkedin, href: companyInfo.social.linkedin },
                { icon: Twitter, href: companyInfo.social.twitter },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-gold hover:border-gold/30 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-white mb-4">Our Services</h4>
            <ul className="space-y-3">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href="/#services"
                    className="text-sm text-muted-foreground hover:text-gold transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-white mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-muted-foreground">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>{companyInfo.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${companyInfo.phoneLink}`}
                  className="flex gap-3 text-sm text-muted-foreground hover:text-gold transition-colors"
                >
                  <Phone className="w-5 h-5 text-gold shrink-0" />
                  {companyInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex gap-3 text-sm text-muted-foreground hover:text-gold transition-colors"
                >
                  <Mail className="w-5 h-5 text-gold shrink-0" />
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex gap-3 text-sm text-muted-foreground">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>{companyInfo.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Crafted for luxury real estate in Guwahati, Assam
          </p>
        </div>
      </div>
    </footer>
  );
}
