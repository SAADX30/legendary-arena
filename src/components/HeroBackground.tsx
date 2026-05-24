export function HeroBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-violet/30 blur-3xl animate-pulse-glow" />
      <div
        className="absolute top-1/2 right-1/4 h-96 w-96 rounded-full bg-magenta/20 blur-3xl animate-pulse-glow"
        style={{ animationDelay: "1.5s" }}
      />
      <div
        className="absolute bottom-1/3 left-1/3 h-80 w-80 rounded-full bg-cyan/25 blur-3xl animate-pulse-glow"
        style={{ animationDelay: "0.7s" }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent" />
      <div className="absolute inset-x-0 inset-y-0 pointer-events-none">
        <div className="h-px w-full bg-cyan/30 blur-sm animate-scan" />
      </div>
    </div>
  );
}
