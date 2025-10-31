import { HeroSection } from "@/components/public/HeroSection";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { AnnouncementBanner } from "@/components/public/AnnouncementBanner";
import { StatsSection } from "@/components/public/StatsSection";
import { FeaturedProker } from "@/components/public/FeaturedProker";
import { UpcomingEvents } from "@/components/public/UpcomingEvents";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <AnnouncementBanner />
      <HeroSection
        title="Bersama Membangun Generasi Unggul"
        subtitle="OSIS SMK LPPMRI 2 Kedungreja - Wadah Aspirasi, Kreativitas, dan Prestasi Siswa"
      />
      <StatsSection />
      <FeaturedProker />
      <UpcomingEvents />
      <Footer />
    </main>
  );
}
