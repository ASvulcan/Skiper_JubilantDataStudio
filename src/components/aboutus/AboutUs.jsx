import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const sectionStyles = {
  padding: '120px 20px',
  background: '#ffffff',
  position: 'relative',
  overflow: 'hidden',
};

const containerStyles = {
  maxWidth: '900px',
  margin: '0 auto',
  position: 'relative',
  zIndex: 1,
};

const decorativeStyles = {
  position: 'absolute',
  width: '600px',
  height: '600px',
  borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(99, 102, 241, 0.06) 0%, transparent 70%)',
  top: '-200px',
  right: '-200px',
  pointerEvents: 'none',
};

const labelStyles = {
  fontSize: '0.9rem',
  fontWeight: '500',
  color: '#6366f1',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  marginBottom: '15px',
  display: 'block',
};

const titleStyles = {
  fontSize: 'clamp(2rem, 4vw, 3rem)',
  fontWeight: '700',
  color: '#1a1a2e',
  marginBottom: '40px',
  letterSpacing: '-0.02em',
  lineHeight: '1.2',
};

const textStyles = {
  fontSize: 'clamp(1rem, 1.2vw, 1.15rem)',
  color: 'rgba(26, 26, 46, 0.75)',
  lineHeight: '1.9',
  marginBottom: '25px',
};

const highlightBoxStyles = {
  background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(168, 85, 247, 0.08) 100%)',
  borderLeft: '4px solid #6366f1',
  padding: '25px 30px',
  borderRadius: '0 12px 12px 0',
  marginTop: '40px',
};

const highlightTextStyles = {
  color: 'rgba(26, 26, 46, 0.9)',
  fontSize: '1.1rem',
  fontWeight: '500',
  fontStyle: 'italic',
  margin: 0,
  lineHeight: '1.7',
};

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const paragraphs = [
    "In a world drowning in data but starving for clarity, we turn numbers into power since 2015. Jubilant Data Studio is a leading data research and strategy firm specializing in high-impact, result-oriented outcomes.",
    "We blend rigorous data science, relentless data crunching, advanced analytics, and deep on-ground insights to produce data that doesn't just inform—it decides. We go beyond surface-level reports. Our work is granular, evidence-driven, and built for action.",
    "We empower campaigns and advocacy organizations with insights that are accurate, unbiased, and immediately deployable. Whether it's identifying swing pockets, prioritizing resource allocation, crafting resonant messaging, or designing micro-targeted interventions, our deliverables are engineered to move the needle—realistically and measurably.",
    "Discretion is our foundation. Results are our reputation. Over the years, we have quietly powered some of the most strategic and successful political operations across India, helping clients convert data into results, insights into influence, and analysis into realistic data.",
  ];

  return (
    <section ref={ref} style={sectionStyles} id="about">
      <div style={decorativeStyles} />
      
      <motion.div
        style={containerStyles}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        <motion.span
          style={labelStyles}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Our Story
        </motion.span>

        <motion.h2
          style={titleStyles}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          About Us
        </motion.h2>

        <motion.div
          style={{
            width: '60px',
            height: '3px',
            background: 'linear-gradient(90deg, #6366f1, #a855f7)',
            marginBottom: '40px',
            borderRadius: '2px',
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: '60px' } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        />

        {paragraphs.map((text, index) => (
          <motion.p
            key={index}
            style={textStyles}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
          >
            {text}
          </motion.p>
        ))}

        <motion.div
          style={highlightBoxStyles}
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          whileHover={{ 
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(168, 85, 247, 0.12) 100%)',
            x: 10
          }}
        >
          <p style={highlightTextStyles}>
            "At Jubilant Data Studio, we don't chase trends. We uncover truths.
            Turning Data into Decisions. Insights into Impact."
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
