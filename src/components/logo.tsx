
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 50"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <style>
        {`
          .heavy { font: bold 40px 'Inter', sans-serif; fill: url(#grad1); }
          .light { font: 12px 'Inter', sans-serif; fill: hsl(var(--foreground)); letter-spacing: 4px; }
        `}
      </style>
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <text x="0" y="35" className="heavy">DCS</text>
      <text x="75" y="32" className="light">DEE CONTROL</text>
    </svg>
  );
}
