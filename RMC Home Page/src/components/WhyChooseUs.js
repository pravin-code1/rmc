"use client";
import { motion } from 'framer-motion';

export default function WhyChooseUs() {
  return (
    <section style={{ padding: '6rem 2rem', background: '#fff' }}>
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
        
        {/* Left Side: Features */}
        <div style={{ flex: '1 1 500px' }}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: '3rem', marginBottom: '2rem' }}
          >
            Why<br/>Royal<br/>Medical<br/>Center?
          </motion.h2>

          <div style={{ display: 'grid', gap: '2rem' }}>
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              style={{ background: 'var(--bg-color-alt)', padding: '2rem', borderRadius: '16px' }}
            >
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary-color-dark)' }}>No Hidden Fees</h3>
              <p>Our pricing is all-inclusive, covering everything you need, including lab testing, medications, physicals and Dr. consultations — no surprises, ever.</p>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Philosophy */}
        <div style={{ flex: '1 1 500px' }}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{ padding: '3rem', background: 'var(--primary-color)', color: '#000', borderRadius: '24px' }}
          >
            <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', lineHeight: 1.3 }}>
              At Royal Medical Center, Optimal Health Starts With Balance.
            </h3>
            <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
              Our hormone therapy programs are customized to your unique needs, ensuring you feel your best today and for years to come. We don’t believe in one-size-fits-all treatments.
            </p>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '1rem', fontSize: '1.1rem', fontWeight: '500' }}>
              <li>✓ Comprehensive Lab Testing</li>
              <li>✓ Ongoing Monitoring</li>
              <li>✓ Medical-Grade Hormone Therapy</li>
              <li>✓ Guidance from Professionals</li>
            </ul>
            <p style={{ marginTop: '2rem', fontStyle: 'italic', opacity: 0.8 }}>
              Your health journey is personal. We’re with you every step of the way.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
