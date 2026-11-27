import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StagesCommanded } from './components/StagesCommanded';
import { ServicesBento } from './components/ServicesBento';
import { BookingPrefill, InquiryAndFooter } from './components/InquiryAndFooter';

export function App() {
  const [isBookingDrawerOpen, setIsBookingDrawerOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});
  const [isEventMinimized, setIsEventMinimized] = useState(false);
  const [isEventStoryOpen, setIsEventStoryOpen] = useState(false);

  const handleOpenBookingDrawer = () => {
    setIsBookingDrawerOpen(true);
  };

  const handleBookSimilarStage = (bookingFormat: string, city: string) => {
    setBookingPrefill({
      eventType: bookingFormat,
      location: city,
    });
    setIsBookingDrawerOpen(true);
  };

  const handleSelectServiceInquiry = (bookingFormat: string) => {
    setBookingPrefill({
      eventType: bookingFormat,
    });
    setIsBookingDrawerOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#130F0D] text-[#F8F5F1] selection:bg-[#E5B869]/30 selection:text-[#F8F5F1]">
        {/* Colorless Blurred Creative Editorial Navigation */}
        <Navbar
          onOpenBookingDrawer={handleOpenBookingDrawer}
          isMinimized={isEventMinimized || isEventStoryOpen}
          onMinimizedChange={setIsEventMinimized}
        />

        {/* Focused 4-Section Editorial Monograph Flow */}
        <main className="relative z-10">
          {/* 01 · Profile — Cool Brown Sanyan Aso-Oke Editorial Hero */}
          <HeroSection onOpenBookingDrawer={handleOpenBookingDrawer} />

          {/* 02 · Events — Pillars & Horizontal Memorable Moments Carousel */}
          <StagesCommanded
            onBookSimilarCeremony={handleBookSimilarStage}
            onEventClick={() => setIsEventMinimized(true)}
            onStoryModalChange={setIsEventStoryOpen}
          />

          {/* 03 · Services — Repertoire & Client Reviews */}
          <ServicesBento onSelectServiceInquiry={handleSelectServiceInquiry} />

          {/* 04 · Book — Date Checker, Slide-Over Drawer & Footer */}
          <InquiryAndFooter
            isDrawerOpen={isBookingDrawerOpen}
            onCloseDrawer={() => setIsBookingDrawerOpen(false)}
            onOpenDrawer={handleOpenBookingDrawer}
            prefill={bookingPrefill}
          />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
