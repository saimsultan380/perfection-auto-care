"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ServiceItem } from "@/content/site";
import { StudioHeader } from "@/components/StudioHeader";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SurfaceLabSection } from "@/components/SurfaceLabSection";
import { WhyPacSection } from "@/components/WhyPacSection";
import { ProcessSection } from "@/components/ProcessSection";
import { WorkSection } from "@/components/WorkSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import {
  BookingModal,
  FloatingWhatsApp,
  MobileActionBar,
  ServiceModal,
} from "@/components/Modals";
import { StudioCursor } from "@/components/StudioCursor";

gsap.registerPlugin(ScrollTrigger);

export function StudioShell() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const [bookingOpen, setBookingOpen] = useState(false);

  // Smooth scrolling via Lenis, disabled automatically for prefers-reduced-motion
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <StudioCursor />
      <StudioHeader onOpenBooking={() => setBookingOpen(true)} />

      <main id="main-content">
        <HeroSection onOpenBooking={() => setBookingOpen(true)} />
        <WhyPacSection onOpenBooking={() => setBookingOpen(true)} />
        <ServicesSection
          onInspectService={(service) => setSelectedService(service)}
        />
        <SurfaceLabSection />
        <ProcessSection />
        <WorkSection onOpenBooking={() => setBookingOpen(true)} />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <MobileActionBar />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
