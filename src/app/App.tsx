import { ThemeProvider } from "next-themes";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AchievementsSection } from "./components/AchievementsSection";
import { SkillsSection } from "./components/SkillsSection";
import { FeaturedProjectSection } from "./components/FeaturedProjectSection";
import { ProjectGallerySection } from "./components/ProjectGallerySection";
import { ExperienceSection } from "./components/ExperienceSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { LoadingScreen } from "./components/LoadingScreen";
import { CursorGlow } from "./components/CursorGlow";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <div className="min-h-screen bg-background text-foreground">
        <LoadingScreen />
        <CursorGlow />
        <Navbar />
        <main>
          <HeroSection />
          <AchievementsSection />
          <SkillsSection />
          <FeaturedProjectSection />
          <ProjectGallerySection />
          <ExperienceSection />
          <ContactSection />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </ThemeProvider>
  );
}