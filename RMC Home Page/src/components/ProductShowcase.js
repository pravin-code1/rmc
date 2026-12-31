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

const products = [
  { id: 1, name: "Testosterone Replacement Therapy", desc: "Revitalize your energy and focus.", img: "https://royalmedicalcenters.com/wp-content/uploads/2026/03/Untitled-design-19.png" },
  { id: 2, name: "Medical Weight Loss", desc: "Advanced solutions for sustainable weight loss.", img: "https://royalmedicalcenters.com/wp-content/uploads/2026/03/Untitled-design.png" },
  { id: 3, name: "Peptide Therapy", desc: "Enhance recovery, anti-aging, and wellness.", img: "https://royalmedicalcenters.com/wp-content/uploads/2026/03/Lipo-c.png" },
];

export default function ProductShowcase() {
  return (
    <section className="container" style={{ padding: '6rem 2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Our Elite Treatments
        </motion.h2>
        <p style={{ marginTop: '1rem', maxWidth: '600px', margin: '1rem auto 0' }}>
          Explore our premier medical services designed to optimize your health and performance.
        </p>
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
        {products.map(product => (
          <motion.div 
            key={product.id}
            variants={itemVariants}
            className="glass-panel"
            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(140, 226, 44, 0.15)' }}
            style={{ padding: '2rem', textAlign: 'center', background: '#fff', border: '1px solid #e2e8f0' }}
          >
            {/* Placeholder for actual scraped product image. Using a colored box for now. */}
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
               <img src={product.img} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{product.name}</h3>
            <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>{product.desc}</p>
            <button style={{
              background: 'transparent',
              border: '2px solid var(--primary-color)',
              padding: '0.5rem 1rem',
              borderRadius: '20px',
              color: 'var(--primary-color-dark)',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'var(--primary-color)'; e.currentTarget.style.color = '#fff'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--primary-color-dark)'; }}
            >
              Learn More
            </button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
