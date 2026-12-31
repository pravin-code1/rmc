"use client";
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  {
    id: "01",
    title: "Initial Consultation",
    desc: "Complete comprehensive panel of labs. Complete review of medical history. Complete physical examination. Physician’s consultation."
  },
  {
    id: "02",
    title: "Personalized Treatment Plan",
    desc: "Our physicians will build a personalized program just for you, designed to target your specific goals, enhance your well-being, and deliver ongoing results through one-on-one care and expert monitoring."
  },
  {
    id: "03",
    title: "Delivered To You",
    desc: "Once the doctor has designed your customized program, and prescribed you the medication, the medication will be discreetly shipped from the pharmacy to your home or office."
  }
];

export default function HowItWorks() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  return (
    <section ref={containerRef} style={{ background: '#f8fafc', padding: '6rem 0', position: 'relative' }}>
      <div className="container" style={{ display: 'flex', gap: '4rem', alignItems: 'flex-start' }}>
        
        {/* Sticky Image Side */}
        <div style={{ flex: 1, position: 'sticky', top: '150px', height: '600px', display: ['none', 'none', 'block'] }}>
          <motion.div 
            style={{
              width: '100%',
              height: '100%',
              backgroundImage: 'url(/assets/medical_technology.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '24px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              scale: useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9])
            }}
          />
        </div>

        {/* Scrolling Text Side */}
        <div style={{ flex: 1, paddingTop: '50px', paddingBottom: '100px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>How Our Programs Work</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
            {steps.map((step, i) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.8 }}
                transition={{ duration: 0.6 }}
                style={{
                  background: '#fff',
                  padding: '3rem',
                  borderRadius: '20px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                  borderLeft: '4px solid var(--primary-color)',
                  position: 'relative'
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '-20px',
                  left: '20px',
                  background: 'var(--primary-color)',
                  color: '#fff',
                  fontWeight: 'bold',
                  fontSize: '1.2rem',
                  padding: '0.5rem 1rem',
                  borderRadius: '12px'
                }}>
                  Step {step.id}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', marginTop: '1rem' }}>{step.title}</h3>
                <p style={{ color: 'var(--text-color-muted)' }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <div style={{ marginTop: '4rem', textAlign: 'center' }}>
            <a href="#inquire" className="btn-primary" style={{ padding: '1rem 3rem' }}>
              I'M READY!
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
