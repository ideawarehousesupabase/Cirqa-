const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) => (
  <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
    {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
    <h2 className="font-serif text-4xl md:text-6xl text-ink leading-[1.05]">{title}</h2>
    {subtitle && (
      <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);

export default SectionHeader;