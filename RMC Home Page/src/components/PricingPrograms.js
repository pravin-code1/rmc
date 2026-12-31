"use client";
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const programs = [
  { id: 1, name: "TRT/HRT Programs", price: "starting at $89/mo", link: "#trt", img: "https://royalmedicalcenters.com/wp-content/uploads/2026/03/Untitled-design-19.png" },
  { id: 2, name: "Peptide Therapy", price: "starting at $139/mo", link: "#peptides", img: "https://royalmedicalcenters.com/wp-content/uploads/2026/03/Lipo-c.png" },
  { id: 3, name: "Weight Loss (GLP-1)", price: "starting at $67/mo", link: "#weight-loss", img: "https://royalmedicalcenters.com/wp-content/uploads/2026/03/Untitled-design.png" },
];

export default function PricingPrograms() {
  return (
    <section className="container" style={{ padding: '6rem 2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '1rem' }}
        >
          Our Programs
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{
            background: 'var(--bg-color-alt)',
            border: '1px solid var(--primary-color)',
            padding: '1.5rem',
            borderRadius: '12px',
            maxWidth: '600px',
            margin: '0 auto 3rem',
            boxShadow: '0 4px 20px rgba(140, 226, 44, 0.1)'
          }}
        >
          <h4 style={{ color: 'var(--primary-color-dark)', marginBottom: '0.5rem' }}>🔥 Low Price Guarantee</h4>
          <p style={{ fontSize: '0.95rem' }}>If you find another clinic that is equal to ours for a better price, we will beat their price by 25%.</p>
        </motion.div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}
      >
        {programs.map(prog => (
          <motion.div 
            key={prog.id}
            variants={itemVariants}
            className="glass-panel"
            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(140, 226, 44, 0.15)' }}
            style={{ padding: '2rem', textAlign: 'center', background: '#fff', border: '1px solid #e2e8f0' }}
          >
            <div style={{ 
              width: '100%', 
              height: '200px', 
              backgroundColor: '#f1f5f9', 
              borderRadius: '12px',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              position: 'relative',
              padding: '1rem'
            }}>
               <img src={prog.img} alt={prog.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{prog.name}</h3>
            <p style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--primary-color-dark)', marginBottom: '1.5rem' }}>{prog.price}</p>
            <a href={prog.link} style={{
              display: 'inline-block',
              background: 'transparent',
              border: '2px solid var(--primary-color)',
              padding: '0.5rem 1rem',
              borderRadius: '20px',
              color: 'var(--primary-color-dark)',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s',
              textDecoration: 'none'
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'var(--primary-color)'; e.currentTarget.style.color = '#fff'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--primary-color-dark)'; }}
            >
              Learn More
            </a>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
