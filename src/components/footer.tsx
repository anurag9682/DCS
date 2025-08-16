import { Logo } from "./logo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-black/50 border-t border-primary/20 py-8">
      <div className="container mx-auto px-4 text-center text-foreground/60">
        <div className="flex justify-center mb-4">
          <Logo className="h-12 w-auto" />
        </div>
        <p>&copy; {currentYear} DCS - DEE CONTROL SERVICES. All Rights Reserved.</p>
        <p className="text-sm mt-2">
          Designed & Developed with Excellence
        </p>
      </div>
    </footer>
  );
}
