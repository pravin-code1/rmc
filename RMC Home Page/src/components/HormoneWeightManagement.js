"use client";
import { motion } from 'framer-motion';

const services = [
  {
    title: "Men’s Testosterone Therapy",
    points: [
      "Restore testosterone levels naturally",
      "Boost energy, mental clarity, and confidence",
      "Improve mental clarity and emotional well-being"
    ]
  },
  {
    title: "Women’s Hormone Therapy",
    points: [
      "Alleviate symptoms of hormonal imbalance",
      "Improve sleep, mood, and overall vitality",
      "Customized estrogen and hormone balancing programs"
    ]
  },
  {
    title: "Weight Loss",
    desc: "At Royal Medical Center, we specialize in helping men and women achieve lasting weight loss through personalized medical programs that restore energy, health, and confidence."
  },
  {
    title: "Peptide Therapy",
    points: [
      "Support natural hormone function",
      "Improve sleep and cognition",
      "Explore medically guided peptide treatments"
    ]
  }
];

export default function HormoneWeightManagement() {
  return (
    <section style={{ padding: '6rem 2rem', background: '#0f172a', color: '#fff' }}>
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '4rem', color: '#fff' }}
        >
          Hormone & Weight Management
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '2rem',
                borderRadius: '16px'
              }}
            >
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem', fontSize: '1.4rem' }}>{service.title}</h3>
              {service.desc ? (
                <p style={{ color: '#cbd5e1' }}>{service.desc}</p>
              ) : (
                <ul style={{ color: '#cbd5e1', paddingLeft: '1.2rem' }}>
                  {service.points.map((pt, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{pt}</li>)}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
