import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <Reveal className={`mb-16 ${align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-2xl"}`}>
      {label && (
        <span className="inline-block text-gold text-sm font-semibold uppercase tracking-[0.2em] mb-4">
          {label}
        </span>
      )}
      <h2 className="heading-section text-foreground">{title}</h2>
      {description && (
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
      <div
        className={`mt-6 h-px w-24 bg-gradient-to-r from-gold to-transparent ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </Reveal>
  );
}
