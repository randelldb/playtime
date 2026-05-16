import { cn } from "@/lib/ui";

type GameTitleProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export function GameTitle({ title, subtitle, className }: GameTitleProps) {
  return (
    <header className={cn("text-center", className)}>
      <h1 className="text-4xl font-black leading-tight text-[var(--color-slate-900)] sm:text-5xl">
        {title}
      </h1>
      {subtitle ? <p className="mt-2 text-lg text-[var(--color-slate-700)] sm:text-xl">{subtitle}</p> : null}
    </header>
  );
}
