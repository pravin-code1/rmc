"use client";
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section 
      ref={ref}
      style={{
        position: 'relative',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-color)'
      }}
    >
      <motion.div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'url(/assets/hero_background.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          y: yBg,
          opacity: 0.8,
          zIndex: 1
        }}
      />
      
      {/* Animated SVG Graphic overlay */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 2, pointerEvents: 'none' }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <motion.path 
            d="M -100 200 Q 300 400, 600 200 T 1300 300"
            fill="transparent"
            stroke="var(--primary-color)"
            strokeWidth="4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
          />
          <motion.circle 
            cx="600" cy="200" r="15" fill="var(--primary-color)"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ duration: 1, delay: 2.2 }}
          />
        </svg>
      </div>

      <motion.div 
        className="glass-panel"
        style={{
          zIndex: 3,
          padding: '4rem',
          textAlign: 'center',
          maxWidth: '800px',
          opacity: opacityText,
          y: useTransform(scrollYProgress, [0, 1], ["0%", "100%"])
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ marginBottom: '1.5rem', color: '#0f172a' }}
        >
          Royal Medical Centers
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{ marginBottom: '1.5rem', fontSize: '1rem', color: 'var(--primary-color-dark)', fontWeight: '600', letterSpacing: '1px' }}
        >
          More Energy • Radiant Skin • Restful Sleep • Sexual Wellness • Balanced Mind • Thicker Hair
        </motion.p>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          style={{ marginBottom: '2.5rem', fontSize: '1.25rem', color: '#334155' }}
        >
          <strong>Personalized to you.</strong> Competitive pricing for Testosterone Therapy, Hormone Therapy, Weight Management, and Peptide programs — personalized and designed around your individual health needs.
        </motion.p>
        <motion.a 
          href="#get-started"
          className="btn-primary"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3, delay: 0.7 }}
        >
          Get Started
        </motion.a>
      </motion.div>
    </section>
  );
}
