import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import HowItWorks from '@/components/HowItWorks';
import Features from '@/components/Features';
import RecognitionFeed from '@/components/RecognitionFeed';
import Rewards from '@/components/Rewards';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <HowItWorks />
      <Features />
      <RecognitionFeed />
      <Rewards />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
