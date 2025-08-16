import { Logo } from "./logo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-background/50 border-t border-primary/20 py-8">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center mb-4">
          <Logo className="h-12 w-auto" />
        </div>
        <p className="text-foreground/90">Copyright &copy; {currentYear} DCS - DEE CONTROL SERVICES. All Rights Reserved.</p>
        <p className="text-sm mt-2 text-muted-foreground">
          Designed & Developed with Excellence
        </p>
      </div>
    </footer>
  );
}
