import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const visionContent = [
  {
    title: "Socio-Economic & Demographic Intelligence",
    description:
      "We decode income patterns, consumption behavior, poverty dynamics, migration trends, and social mobility across urban and rural divides. Whether mapping inequality hotspots or forecasting livelihood shifts, our socio-economic models help clients design targeted interventions and inclusive growth strategies.",
    icon: "📊",
  },
  {
    title: "Political & Governance Analytics",
    description:
      "We measure public sentiment, voting behavior, policy acceptance, and governance effectiveness using survey data, social media signals, and administrative records. This enables political campaigns, think tanks, and governments to craft responsive, data-backed strategies.",
    icon: "🏛️",
  },
  {
    title: "Rural & Urban Development Analytics",
    description:
      "From agricultural productivity and rural electrification to urban housing affordability and smart-city readiness, we bridge the rural-urban data gap. Our geospatial and econometric models power evidence-based policymaking and investment prioritization.",
    icon: "🌆",
  },
  {
    title: "Finance & Economic Forecasting",
    description:
      "We deliver financial inclusion analysis, credit risk modeling in underserved markets, remittances impact assessments, and macroeconomic scenario planning. Clients rely on us for investment feasibility studies, market sizing, and financial policy insights.",
    icon: "💹",
  },
  {
    title: "Health Insights",
    description:
      "Using national surveys, hospital records, and real-time outbreak data, we analyze disease burden, access disparities, maternal & child health, and nutrition security. Our predictive models support epidemic preparedness and program evaluation.",
    icon: "🏥",
  },
  {
    title: "Education & Human Capital Development",
    description:
      "We track learning outcomes, skill gaps, dropout patterns, and education ROI across regions. Our work informs scholarship targeting, teacher deployment strategies, EdTech readiness, and long-term human capital planning.",
    icon: "📚",
  },
  {
    title: "Entertainment & Sports Market Research",
    description:
      "We analyze audience preferences, content consumption trends, celebrity influence, OTT dynamics, sports viewership, fan engagement, and sponsorship ROI—helping media houses, platforms, and brands maximize reach and revenue.",
    icon: "🎬",
  },
];

const sectionStyles = {
  padding: '120px 20px',
  background: 'linear-gradient(180deg, #f8f9fc 0%, #ffffff 100%)',
  minHeight: '100vh',
};

const containerStyles = {
  maxWidth: '1200px',
  margin: '0 auto',
};

const headerStyles = {
  textAlign: 'center',
  marginBottom: '80px',
};

const titleStyles = {
  fontSize: 'clamp(2rem, 4vw, 3rem)',
  fontWeight: '700',
  color: '#1a1a2e',
  marginBottom: '1.5rem',
  letterSpacing: '-0.02em',
};

const subtitleStyles = {
  fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
  color: 'rgba(26, 26, 46, 0.7)',
  maxWidth: '800px',
  margin: '0 auto',
  lineHeight: '1.8',
};

const gridStyles = {
  display: 'grid',
  gap: '30px',
};

const cardStyles = {
  background: '#ffffff',
  borderRadius: '20px',
  padding: '40px',
  border: '1px solid rgba(99, 102, 241, 0.1)',
  boxShadow: '0 4px 30px rgba(0, 0, 0, 0.05)',
  position: 'relative',
  overflow: 'hidden',
};

const iconStyles = {
  fontSize: '2.5rem',
  marginBottom: '20px',
  display: 'inline-block',
};

const cardTitleStyles = {
  fontSize: '1.4rem',
  fontWeight: '600',
  color: '#1a1a2e',
  marginBottom: '15px',
  letterSpacing: '-0.01em',
};

const cardDescStyles = {
  fontSize: '1rem',
  color: 'rgba(26, 26, 46, 0.7)',
  lineHeight: '1.7',
};

const glowStyles = {
  position: 'absolute',
  top: '-50%',
  left: '-50%',
  width: '200%',
  height: '200%',
  background: 'radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)',
  opacity: 0,
  transition: 'opacity 0.5s ease',
  pointerEvents: 'none',
};

const footerBoxStyles = {
  marginTop: '80px',
  background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(168, 85, 247, 0.08) 100%)',
  borderRadius: '20px',
  padding: '50px',
  border: '1px solid rgba(99, 102, 241, 0.15)',
  textAlign: 'center',
};

const footerTextStyles = {
  color: 'rgba(26, 26, 46, 0.8)',
  fontSize: '1.1rem',
  lineHeight: '2',
  marginBottom: '30px',
};

const contactButtonStyles = {
  display: 'inline-block',
  padding: '16px 40px',
  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  color: '#ffffff',
  fontSize: '1rem',
  fontWeight: '500',
  borderRadius: '50px',
  textDecoration: 'none',
  letterSpacing: '0.05em',
  boxShadow: '0 10px 40px rgba(99, 102, 241, 0.3)',
};

function Card({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      style={cardStyles}
      initial={{ 
        opacity: 0, 
        x: isEven ? -80 : 80,
        y: 20
      }}
      animate={isInView ? { 
        opacity: 1, 
        x: 0,
        y: 0
      } : {}}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: '0 10px 50px rgba(99, 102, 241, 0.15)',
        border: '1px solid rgba(99, 102, 241, 0.3)',
      }}
    >
      <motion.div
        style={glowStyles}
        whileHover={{ opacity: 1 }}
      />
      
      <motion.span 
        style={iconStyles}
        initial={{ scale: 0, rotate: -180 }}
        animate={isInView ? { scale: 1, rotate: 0 } : {}}
        transition={{ 
          delay: index * 0.15 + 0.3, 
          type: 'spring', 
          stiffness: 200 
        }}
      >
        {item.icon}
      </motion.span>
      
      <motion.h3 
        style={cardTitleStyles}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: index * 0.15 + 0.4 }}
      >
        {item.title}
      </motion.h3>
      
      <motion.p 
        style={cardDescStyles}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: index * 0.15 + 0.5 }}
      >
        {item.description}
      </motion.p>

      <motion.div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, transparent, #6366f1, #a855f7, transparent)',
          opacity: 0,
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

export default function Vision() {
  const headerRef = useRef(null);
  const footerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });
  const isFooterInView = useInView(footerRef, { once: true, margin: '-100px' });

  return (
    <section style={sectionStyles} id="expertise">
      <div style={containerStyles}>
        <motion.div 
          ref={headerRef}
          style={headerStyles}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            style={{
              width: '60px',
              height: '3px',
              background: 'linear-gradient(90deg, #6366f1, #a855f7)',
              margin: '0 auto 30px',
              borderRadius: '2px',
            }}
            initial={{ width: 0 }}
            animate={isHeaderInView ? { width: '60px' } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
          <h2 style={titleStyles}>What We Do</h2>
          <p style={subtitleStyles}>
            In a world drowning in information, what separates insight from noise is expertise.
            At Jubilant Data Studio, we transform complex multi-dimensional data into
            actionable, high-impact strategies for governments, corporations, NGOs, businesses,
            and development organizations.
          </p>
        </motion.div>

        <div style={gridStyles}>
          {visionContent.map((item, index) => (
            <Card key={index} item={item} index={index} />
          ))}
        </div>

        <motion.div
          ref={footerRef}
          style={footerBoxStyles}
          initial={{ opacity: 0, y: 40 }}
          animate={isFooterInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p style={footerTextStyles}>
            <strong style={{ color: '#1a1a2e' }}>Our approach combines:</strong><br />
            Multi-source data integration (surveys, satellite, administrative, digital exhaust) • 
            Advanced econometrics & ML tailored to emerging markets • 
            Storytelling that converts insights into decisions • 
            Strict ethical & contextual data practices
          </p>
          
          <motion.a
            href="mailto:jubilantds@gmail.com"
            style={contactButtonStyles}
            whileHover={{ 
              scale: 1.05, 
              boxShadow: '0 15px 50px rgba(99, 102, 241, 0.5)' 
            }}
            whileTap={{ scale: 0.98 }}
          >
            Get In Touch
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
