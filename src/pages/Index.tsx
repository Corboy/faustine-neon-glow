import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import About from '@/components/About';
import CaseStudies from '@/components/CaseStudies';
import TrustedBy from '@/components/TrustedBy';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import LoadingScreen from '@/components/LoadingScreen';
import ParticleBackground from '@/components/ParticleBackground';
import WaterBackground from '@/components/WaterBackground';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import CustomCursor from '@/components/CustomCursor';
import SmoothScroll from '@/components/SmoothScroll';
import Blog from '@/components/Blog';
import CTASection from '@/components/CTASection';
import { LanguageProvider } from '@/contexts/LanguageContext';

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background relative cursor-none">
        <LoadingScreen />
        <CustomCursor />
        <SmoothScroll />
        <WaterBackground />
        <ParticleBackground />
        <Header />
        <main className="relative z-10">
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <CaseStudies />
          <TrustedBy />
          <Testimonials />
          <Blog />
          <CTASection />
          <Contact />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </LanguageProvider>
  );
};

export default Index;
