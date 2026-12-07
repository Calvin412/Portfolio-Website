import { cn } from "@/lib/utils";

function Pattern({ pattern, accent }) {
  if (pattern === "orbit") {
    return (
      <>
        <div
          className="absolute left-[14%] top-[16%] aspect-square w-[46%] rounded-full border"
          style={{ borderColor: accent, opacity: 0.45 }}
        />
        <div
          className="absolute left-[24%] top-[26%] aspect-square w-[26%] rounded-full border"
          style={{ borderColor: accent, opacity: 0.7 }}
        />
        <div
          className="absolute right-[18%] top-[22%] h-3 w-3 rounded-full"
          style={{ backgroundColor: accent }}
        />
        <div
          className="absolute bottom-[18%] right-[16%] h-20 w-20 rounded-full blur-xl"
          style={{ backgroundColor: accent, opacity: 0.3 }}
        />
      </>
    );
  }

  if (pattern === "grid") {
    return (
      <>
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: `linear-gradient(${accent}55 1px, transparent 1px), linear-gradient(90deg, ${accent}55 1px, transparent 1px)`,
            backgroundSize: "34px 34px",
            maskImage: "radial-gradient(circle at 50% 45%, black, transparent 72%)",
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-2xl border backdrop-blur-sm"
          style={{ borderColor: accent, backgroundColor: `${accent}1f` }}
        />
      </>
    );
  }

  if (pattern === "waves") {
    return (
      <>
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="absolute left-[-10%] h-24 w-[130%] rounded-[50%] border"
            style={{
              borderColor: accent,
              opacity: 0.45 - item * 0.1,
              top: `${22 + item * 20}%`,
              transform: `rotate(${item % 2 === 0 ? -8 : 7}deg)`,
            }}
          />
        ))}
      </>
    );
  }

  if (pattern === "arch") {
    return (
      <>
        <div
          className="absolute bottom-0 left-1/2 h-[72%] w-[58%] -translate-x-1/2 rounded-t-full border"
          style={{ borderColor: accent, backgroundColor: `${accent}18` }}
        />
        <div
          className="absolute bottom-[16%] left-1/2 h-[36%] w-[34%] -translate-x-1/2 rounded-t-full"
          style={{ backgroundColor: accent, opacity: 0.25 }}
        />
      </>
    );
  }

  if (pattern === "dots") {
    return (
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: `radial-gradient(${accent} 1.5px, transparent 1.5px)`,
          backgroundSize: "22px 22px",
          maskImage: "linear-gradient(to bottom, transparent, black 30%, black 70%, transparent)",
        }}
      />
    );
  }

  return (
    <div
      className="absolute inset-0 opacity-40"
      style={{
        backgroundImage: `repeating-linear-gradient(135deg, ${accent}55 0 2px, transparent 2px 18px)`,
      }}
    />
  );
}

export default function ProjectVisual({ visual, className, preview = false }) {
  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden bg-cover",
        preview && "scale-105",
        className,
      )}
      style={{
        backgroundImage: `linear-gradient(135deg, ${visual.from} 0%, ${visual.to} 100%)`,
      }}
    >
      <div
        className="absolute -left-10 -top-10 h-40 w-40 rounded-full blur-3xl"
        style={{ backgroundColor: visual.accent, opacity: 0.22 }}
      />
      <Pattern pattern={visual.pattern} accent={visual.accent} />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-5">
        <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-foreground/55">
          Placeholder visual
        </span>
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: visual.accent }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
