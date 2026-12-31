import Hero from '../components/Hero';
import PricingPrograms from '../components/PricingPrograms';
import WhyChooseUs from '../components/WhyChooseUs';
import HormoneWeightManagement from '../components/HormoneWeightManagement';
import HowItWorks from '../components/HowItWorks';
import Disclaimers from '../components/Disclaimers';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Royal Medical Centers | The Largest Online Healthcare Clinic',
  description: 'Affordable Pricing, Enjoy Increased Energy & Focus!',
}

export default function Home() {
  return (
    <main>
      <Hero />
      <PricingPrograms />
      <WhyChooseUs />
      <HormoneWeightManagement />
      <HowItWorks />
      
      <section style={{ padding: '6rem 2rem', textAlign: 'center', background: '#0f172a', color: '#fff' }}>
        <div className="container">
          <h2 style={{ color: '#fff', marginBottom: '2rem' }}>Ready to Reclaim Your Health?</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 3rem', color: '#cbd5e1', fontSize: '1.25rem' }}>
            Let’s build a personalized plan just for you to get started. Hormone Therapy for Men and Women — Customized Care You Can Trust.
          </p>
          <a href="#" className="btn-primary" style={{ fontSize: '1.25rem', padding: '1.25rem 3rem' }}>
            Get Started Today
          </a>
        </div>
      </section>
      
      <Disclaimers />
      <Footer />
    </main>
  );
}
