import Image from "next/image";

export function Logo({ className }: { className?: string }) {
  return (
    <Image 
      src="/log.png"
      alt="DCS Logo"
      width={256}
      height={256}
      className={className}
      priority
    />
  );
}
