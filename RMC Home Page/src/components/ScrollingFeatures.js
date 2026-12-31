"use client";
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const features = [
  {
    id: 1,
    title: "Expert Medical Team",
    desc: "Our board-certified physicians specialize in hormone optimization and preventative medicine, delivering personalized care."
  },
  {
    id: 2,
    title: "Cutting-Edge Technology",
    desc: "We utilize the latest advancements in medical science to track your progress and ensure optimal results."
  },
  {
    id: 3,
    title: "Convenient Telehealth",
    desc: "Experience world-class healthcare from the comfort of your home with our seamless telehealth platform."
  }
];

export default function ScrollingFeatures() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  return (
    <section ref={containerRef} style={{ background: '#f8fafc', padding: '6rem 0', position: 'relative' }}>
      <div className="container" style={{ display: 'flex', gap: '4rem', alignItems: 'flex-start' }}>
        
        {/* Sticky Image Side */}
        <div style={{ flex: 1, position: 'sticky', top: '150px', height: '600px' }}>
          <motion.div 
            style={{
              width: '100%',
              height: '100%',
              backgroundImage: 'url(/assets/doctor_consultation.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '24px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              scale: useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9])
            }}
          />
        </div>

        {/* Scrolling Text Side */}
        <div style={{ flex: 1, paddingTop: '100px', paddingBottom: '100px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Why Choose Royal Medical?</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
            {features.map((feature, i) => (
              <motion.div 
                key={feature.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.8 }}
                transition={{ duration: 0.6 }}
                style={{
                  background: '#fff',
                  padding: '3rem',
                  borderRadius: '20px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                  borderLeft: '4px solid var(--primary-color)'
                }}
              >
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{feature.title}</h3>
                <p>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
