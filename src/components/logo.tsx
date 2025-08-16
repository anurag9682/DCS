
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 270 50"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="DCS Logo"
    >
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <style>
        {`
          .heavy { font: bold 40px 'Inter', sans-serif; fill: url(#grad1); }
          .light { font: 16px 'Inter', sans-serif; fill: hsl(var(--foreground)); letter-spacing: 0.5px; }
        `}
      </style>
      <text x="0" y="38" className="heavy">DCS</text>
      <text x="95" y="22" className="light">DEE CONTROL</text>
      <text x="95" y="42" className="light">SERVICES</text>
    </svg>
  );
}
