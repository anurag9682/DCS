"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ParticleBackground } from "@/components/particle-background";

export default function CareerPage() {
  return (
    <div className="relative overflow-x-hidden">
      <ParticleBackground />
      <Header />
      <main className="relative z-10">
        <section className="min-h-screen flex flex-col items-center justify-center p-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Careers</h1>
            <p className="text-lg md:text-xl text-foreground/80">
              Sorry, we are not currently hiring.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
