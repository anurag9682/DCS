"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { HardHat, Building2, Wrench, Users, Handshake, BadgeCheck, CheckCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { FeedbackForm } from "@/components/feedback-form";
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
    { src: "https://placehold.co/800x600.png", alt: "Construction site 2", hint: "construction worker" },
    { src: "https://placehold.co/800x600.png", alt: "Modern building exterior", hint: "office building" },
  ];

  const testimonials = [
    { quote: "DCS has been an invaluable partner. Their professionalism and commitment to quality are second to none.", client: "Client A" },
    { quote: "The team at DCS is incredibly skilled and reliable. They consistently exceed our expectations.", client: "Client B" },
    { quote: "A fantastic company to work with. Their tailored solutions have significantly improved our operations.", client: "Client C" },
    { quote: "We are extremely satisfied with the manpower solutions provided by DCS. Truly a game-changer for our projects.", client: "Client D" },
    { quote: "Their facility management services are top-notch. Efficient, professional, and always on time.", client: "Client E" },
  ];

  const partnerLogos = [
    { src: "https://placehold.co/200x100.png", alt: "KPL Logo", hint: "company logo" },
    { src: "https://placehold.co/200x100.png", alt: "VK Packwell Logo", hint: "company logo" },
    { src: "https://placehold.co/200x100.png", alt: "Partner 3", hint: "company logo" },
    { src: "https://placehold.co/200x100.png", alt: "Partner 4", hint: "company logo" },
  ];

  return (
    <div className="relative overflow-x-hidden bg-background">
      <ParticleBackground />
      <Header />
      <main className="relative z-10">
        {/* Hero Section */}
        <motion.section 
          id="home" 
          className="min-h-screen flex flex-col items-center justify-center p-4"
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-8">
            <motion.div variants={itemVariants} className="flex justify-center md:justify-start w-full md:w-1/2">
              <Image
                src="/log.png"
                alt="Company Logo"
                width={600}   
                height={600}  
                className="w-[300px] h-[300px] md:w-[500px] md:h-[500px]"
                priority
              />
            </motion.div>

            <motion.div variants={itemVariants} className="text-center md:text-left md:w-1/2">
              <p className="mt-4 max-w-xl text-lg md:text-xl text-foreground/80">
                Empowering Excellence: Your Trusted Partner for Manpower Solutions, Collaborative Ventures, and Construction Expertise
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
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

        {/* Vision & Mission Section */}
        <motion.section id="vision-mission" className="py-24 px-4 container" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionTitle>Vision & Mission</SectionTitle>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div variants={itemVariants}>
              <Card className="h-full bg-card/50 backdrop-blur-sm card-glow">
                <CardHeader><CardTitle>Our Vision</CardTitle></CardHeader>
                <CardContent>
                  <p className="text-foreground/80">To be the leading provider of integrated services, recognized for our commitment to excellence, innovation, and client success. We aim to set new industry benchmarks and be the partner of choice for businesses seeking reliable and efficient solutions.</p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Card className="h-full bg-card/50 backdrop-blur-sm card-glow">
                <CardHeader><CardTitle>Our Mission</CardTitle></CardHeader>
                <CardContent>
                  <p className="text-foreground/80">To deliver top-tier services that drive success and foster long-term partnerships built on trust and mutual growth. We are dedicated to providing exceptional value and exceeding client expectations in every project we undertake.</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.section>

        {/* About Section */}
        <motion.section id="about" className="py-24 px-4 container" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionTitle>About Us</SectionTitle>
          <p className="text-center max-w-4xl mx-auto mb-16 text-lg text-foreground/80">
            Welcome to DCS (DEE CONTROL SERVICES)! We specialize in providing comprehensive service solutions to clients across industries. Our mission is to empower excellence through our range of services, ensuring client satisfaction and exceeding industry standards.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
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

        {/* Services Section */}
        <motion.section id="services" className="py-24 px-4 container" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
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

        {/* Why Choose Us Section */}
        <motion.section id="why-us" className="py-24 px-4 container" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <SectionTitle>Why Choose Us?</SectionTitle>
            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                {whyChooseUsItems.map((item, index) => (
                    <motion.div key={index} variants={itemVariants} className="flex items-start gap-4">
                        <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                        <p className="text-lg text-foreground/80">{item}</p>
                    </motion.div>
                ))}
            </div>
        </motion.section>

        {/* Gallery Section */}
        <motion.section id="gallery" className="py-24" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionTitle>Our Gallery</SectionTitle>
          <div className="marquee-container">
            <div className="marquee">
              {[...galleryImages, ...galleryImages].map((image, i) => (
                  <div key={i} className="marquee-item p-2">
                    <Card className="overflow-hidden card-glow bg-card/50 backdrop-blur-sm">
                      <CardContent className="p-0">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={400}
                          height={300}
                          data-ai-hint={image.hint}
                          className="w-full h-auto aspect-[4/3] object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </CardContent>
                    </Card>
                  </div>
              ))}
            </div>
          </div>
        </motion.section>
        
        {/* Testimonials Section */}
        <motion.section id="testimonials" className="py-24 px-4" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <SectionTitle>What Our Clients Say</SectionTitle>
            <div className="marquee-container">
              <div className="marquee-reverse">
                {[...testimonials, ...testimonials].map((testimonial, i) => (
                  <div key={i} className="marquee-item p-2 text-center">
                    <Card className="bg-card/50 backdrop-blur-sm card-glow h-full">
                      <CardContent className="p-8 flex flex-col justify-center items-center h-full">
                        <p className="text-xl italic mb-4">"{testimonial.quote}"</p>
                        <p className="font-bold text-primary">- {testimonial.client}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
        </motion.section>

        {/* Feedback Section */}
        <motion.section id="feedback" className="py-24 px-4 container" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionTitle>Give us your Feedback</SectionTitle>
          <div className="max-w-3xl mx-auto">
            <motion.div variants={itemVariants}>
              <FeedbackForm />
            </motion.div>
          </div>
        </motion.section>

        {/* Partners Section */}
        <motion.section id="partners" className="py-24" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <SectionTitle>Our Partners</SectionTitle>
            <div className="container mx-auto">
                <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
                    {partnerLogos.map((logo, index) => (
                        <motion.div key={index} variants={itemVariants}>
                            <Image
                                src={logo.src}
                                alt={logo.alt}
                                width={150}
                                height={75}
                                data-ai-hint={logo.hint}
                                className="w-32 h-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section id="contact" className="py-24 px-4 container" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <SectionTitle>Get In Touch</SectionTitle>
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <motion.div variants={itemVariants} className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
                <p className="mb-4 text-foreground/80">Have a project in mind or need a reliable partner for your manpower needs? Contact us today to discuss how we can help you achieve your goals.</p>
                <div className="space-y-4">
                   <p><strong>Email:</strong> deecontrol@gmail.com</p>
                   <p><strong>Phone:</strong> +91-9628611111, +91-9935834481</p>
                   <p><strong>Address:</strong> I-805 Gujaini Kanpur 208022</p>
                </div>
              </div>
              <div>
                 <h3 className="text-2xl font-bold mb-4">Our Location</h3>
                 <div className="aspect-video rounded-lg overflow-hidden border border-primary/20">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3572.316024903333!2d80.2714006752009!3d26.44521447692795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c475a1338048f%3A0x1e374cde4f41346e!2sDEE%20CONTROL%20SERVICES!5e0!3m2!1sen!2sin!4v1721898745508!5m2!1sen!2sin"
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen={false} 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                 </div>
              </div>
            </motion.div>
            <motion.div variants={itemVariants}>
              <ContactForm />
            </motion.div>
          </div>
        </motion.section>

      </main>
      <Footer />
    </div>
  );
}
