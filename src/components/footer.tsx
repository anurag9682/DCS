import Image from "next/image";

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-background/50 border-t border-primary/20 py-8">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center mb-4">
          <Image src="/log.png" alt="DCS Logo" width={100} height={48} className="h-12 w-auto" />
        </div>
        <p className="text-foreground/90">Copyright &copy; {currentYear} DCS - DEE CONTROL SERVICES. All Rights Reserved.</p>
        <p className="text-sm mt-2 text-foreground/70">
          Designed & Developed with Excellence
        </p>
      </div>
    </footer>
  );
}
