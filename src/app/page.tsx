"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { HardHat, Building2, Wrench, Users, Handshake, BadgeCheck } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { ParticleBackground } from "@/components/particle-background";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
    <span className="glow-underline">{children}</span>
  </h2>
);

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.2 } 
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Home() {
  const services = [
    { icon: HardHat, title: "Construction Contracting", description: "Residential, commercial, and industrial projects." },
    { icon: Building2, title: "Facility Management", description: "Ensuring optimal functionality and efficiency." },
    { icon: Wrench, title: "Renovation & Maintenance", description: "Preserving and enhancing property value." },
    { icon: Users, title: "Manpower Supply", description: "Skilled manpower for various industries." },
    { icon: Handshake, title: "Industry Collaborations", description: "Leveraging partnerships for growth and innovation." },
  ];

  const values = ["Integrity", "Professionalism", "Reliability", "Safety", "Quality", "Efficiency"];

  const whyChooseUsItems = [
    "Industry expertise and specialized knowledge",
    "Tailored solutions to meet unique client needs",
    "Commitment to quality, reliability, and customer satisfaction",
    "Collaborative approach and dedicated support",
  ];

  const galleryImages = [
    { src: "https://placehold.co/800x600.png", alt: "Construction site", hint: "construction site" },
    { src: "https://placehold.co/800x600.png", alt: "Facility management", hint: "modern building" },
    { src: "https://placehold.co/800x600.png", alt: "Renovation project", hint: "interior renovation" },
    { src: "https://placehold.co/800x600.png", alt: "Skilled workers", hint: "factory workers" },
    { src: "https://placehold.co/800x600.png", alt: "Business collaboration", hint: "business meeting" },
  ];

  const testimonials = [
    { quote: "DCS has been an invaluable partner. Their professionalism and commitment to quality are second to none.", client: "Client A" },
    { quote: "The team at DCS is incredibly skilled and reliable. They consistently exceed our expectations.", client: "Client B" },
    { quote: "A fantastic company to work with. Their tailored solutions have significantly improved our operations.", client: "Client C" },
  ];

  const partnerLogos = [
    { src: "https://placehold.co/200x100.png", alt: "KPL Logo", hint: "company logo" },
    { src: "https://placehold.co/200x100.png", alt: "VK Packwell Logo", hint: "company logo" },
    { src: "https://placehold.co/200x100.png", alt: "Partner 3", hint: "company logo" },
    { src: "https://placehold.co/200x100.png", alt: "Partner 4", hint: "company logo" },
  ];

  return (
    <div className="relative overflow-x-hidden">
      <ParticleBackground />
      <Header />
      <main className="relative z-10">
        <motion.section 
          id="home" 
          className="min-h-screen flex flex-col items-center justify-center p-4"
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <motion.div variants={itemVariants} className="flex-shrink-0 md:w-1/2">
              <Image
                src="/log.png"
                alt="Company Logo"
                width={400}
                height={400}
                className="w-64 h-auto md:w-96 mx-auto md:mx-0"
                priority
              />
            </motion.div>
            <motion.div variants={itemVariants} className="text-center md:text-left md:w-1/2">
              <p className="mt-4 max-w-xl text-lg md:text-xl text-foreground/80">
                Empowering Excellence: Your Trusted Partner for Manpower Solutions, Collaborative Ventures, and Construction Expertise
              </p>
              <div 
                className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              >
                <Button asChild size="lg" className="btn-glow bg-primary/90 hover:bg-primary">
                  <a href="#services">Explore Our Services</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="btn-glow border-primary text-primary hover:bg-primary/10 hover:text-primary">
                  <a href="#contact">Contact Us</a>
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section id="about" className="min-h-screen py-24 px-4 container" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionTitle>About Us</SectionTitle>
          <p className="text-center max-w-4xl mx-auto mb-16 text-lg text-foreground/80">
            Welcome to DCS (DEE CONTROL SERVICES)! We specialize in providing comprehensive service solutions to clients across industries. Our mission is to empower excellence through our range of services, ensuring client satisfaction and exceeding industry standards.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div variants={itemVariants}>
              <Card className="h-full bg-card/50 backdrop-blur-sm card-glow">
                <CardHeader><CardTitle>Our Mission</CardTitle></CardHeader>
                <CardContent>To deliver top-tier services that drive success and foster long-term partnerships built on trust and mutual growth.</CardContent>
              </Card>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Card className="h-full bg-card/50 backdrop-blur-sm card-glow">
                <CardHeader><CardTitle>Our Values</CardTitle></CardHeader>
                <CardContent>
                  <ul className="grid grid-cols-2 gap-2">
                    {values.map(value => <li key={value} className="flex items-center gap-2"><BadgeCheck className="w-4 h-4 text-primary" /> {value}</li>)}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Card className="h-full bg-card/50 backdrop-blur-sm card-glow">
                <CardHeader><CardTitle>Our Commitment</CardTitle></CardHeader>
                <CardContent>We are committed to excellence in every project, ensuring safety, quality, and efficiency from start to finish.</CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.section>

        <motion.section id="services" className="min-h-screen py-24 px-4 container" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionTitle>Our Services</SectionTitle>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card className="text-center h-full bg-card/50 backdrop-blur-sm card-glow group">
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      <service.icon className="w-16 h-16 text-primary transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section id="collaborations" className="min-h-screen py-24 px-4 container" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionTitle>Experience & Collaborations</SectionTitle>
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <motion.div variants={itemVariants} className="bg-card/50 backdrop-blur-sm p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-primary">KPL Collaboration</h3>
              <p className="text-foreground/80">DCS provides skilled production manpower to fulfill KPL’s production requirements.</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-card/50 backdrop-blur-sm p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-primary">VK Packwell Collaboration</h3>
              <p className="text-foreground/80">DCS supplies skilled manpower for production operations of patented ISI mark irrigation and micro irrigation systems (Drip, Sprinkler, and Rain) with innovative technology.</p>
            </motion.div>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {partnerLogos.map((logo, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Image src={logo.src} alt={logo.alt} width={150} height={75} data-ai-hint={logo.hint} className="grayscale hover:grayscale-0 transition-all duration-300" />
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section id="why-us" className="min-h-screen py-24 px-4 container" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionTitle>Why Choose Us</SectionTitle>
          <div className="max-w-3xl mx-auto space-y-6">
            {whyChooseUsItems.map((item, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card className="bg-card/50 backdrop-blur-sm card-glow">
                  <CardContent className="p-6 flex items-center gap-4">
                    <BadgeCheck className="w-8 h-8 text-primary shrink-0" />
                    <p className="text-lg">{item}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section id="gallery" className="py-24 px-4 container" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionTitle>Projects Showcase</SectionTitle>
          <Carousel className="w-full max-w-5xl mx-auto">
            <CarouselContent>
              {galleryImages.map((image, i) => (
                <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden bg-card/50 backdrop-blur-sm">
                      <CardContent className="p-0">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={800}
                          height={600}
                          data-ai-hint={image.hint}
                          className="w-full h-auto object-cover aspect-video transition-transform duration-300 hover:scale-105"
                        />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </motion.section>

        <motion.section id="testimonials" className="py-24 px-4 bg-black/20" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <div className="container">
            <SectionTitle>Client Feedback</SectionTitle>
            <Carousel opts={{ loop: true }} className="w-full max-w-3xl mx-auto">
              <CarouselContent>
                {testimonials.map((testimonial, i) => (
                  <CarouselItem key={i}>
                    <div className="p-1">
                      <Card className="bg-card/50 backdrop-blur-sm">
                        <CardContent className="p-8 text-center">
                          <p className="text-xl italic mb-4">"{testimonial.quote}"</p>
                          <p className="font-bold text-primary">- {testimonial.client}</p>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </motion.section>

        <motion.section id="contact" className="min-h-screen py-24 px-4 container" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionTitle>Contact Us</SectionTitle>
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div variants={itemVariants}>
              <ContactForm />
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-primary">Our Details</h3>
                <div className="space-y-2 text-lg text-foreground/80">
                  <p><strong>Website:</strong> www.deecontrol.com</p>
                  <p><strong>Email:</strong> deecontrol@official.com</p>
                  <p><strong>Phone:</strong> +91-9628601111</p>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-primary">Our Location</h3>
                <div className="aspect-video w-full rounded-lg overflow-hidden border-2 border-primary/20">
                  <Image src="https://placehold.co/600x400.png" alt="Map" width={600} height={400} data-ai-hint="world map" className="w-full h-full object-cover" />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </main>
      <Footer />
    </div>
  );
}
