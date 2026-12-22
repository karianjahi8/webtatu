import { Helmet } from 'react-helmet-async';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import WhyUsSection from '@/components/WhyUsSection';
import AIAdvisorsSection from '@/components/AIAdvisorsSection';
import WhitePaperDownload from '@/components/WhitePaperDownload';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>WEB TATU HUB | Compliance Services for African Markets</title>
        <meta 
          name="description" 
          content="Africa-focused, advisor-led compliance support for digital-asset and fintech teams: regulatory mapping, licensing readiness, evidence planning, and ongoing compliance operations." 
        />
        <meta name="keywords" content="compliance as a service Africa, VASP licensing readiness, fintech compliance Africa, regulatory mapping, digital asset compliance, licensing support" />
        <link rel="canonical" href="https://webtatuhub.com" />
        
        {/* Open Graph */}
        <meta property="og:title" content="WEB TATU HUB | Compliance Services for African Markets" />
        <meta property="og:description" content="Advisor-led regulatory mapping, licensing readiness, and ongoing compliance support for digital-asset and fintech teams across Africa." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://webtatuhub.com" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@WebTatuhub" />
        <meta name="twitter:title" content="WEB TATU HUB | Compliance Services for African Markets" />
        <meta name="twitter:description" content="Advisor-led regulatory mapping, licensing readiness, and ongoing compliance support for digital-asset and fintech teams across Africa." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navigation />
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <WhyUsSection />
          <AIAdvisorsSection />
          <WhitePaperDownload />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
