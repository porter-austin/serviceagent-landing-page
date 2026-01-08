import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import HowItWorks from '@/components/HowItWorks';
import CaseStudies from '@/components/CaseStudies';
import ROICalculator from '@/components/ROICalculator';
import Industries from '@/components/Industries';
import WhyUs from '@/components/WhyUs';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <CaseStudies />
        <ROICalculator />
        <Industries />
        <WhyUs />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
