export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-glow text-sm font-bold text-white shadow-lg shadow-accent/30">
        P
      </span>
      <span className="text-base font-semibold tracking-tight text-white">
        ProByte<span className="text-accent-soft">Solution</span>
      </span>
    </span>
  );
}
