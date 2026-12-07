import { cn } from "@/lib/utils";

export default function SectionHeading({
  label,
  title,
  description,
  align = "left",
  className,
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {label ? (
        <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-accent">
          <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
          {label}
        </p>
      ) : null}
      <h2 className="text-balance text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-7 text-muted sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
