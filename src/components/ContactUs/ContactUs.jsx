import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

const sectionStyles = {
  padding: '120px 20px',
  background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fc 100%)',
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
};

const containerStyles = {
  maxWidth: '700px',
  margin: '0 auto',
  width: '100%',
};

const headerStyles = {
  textAlign: 'center',
  marginBottom: '50px',
};

const titleStyles = {
  fontSize: 'clamp(2rem, 4vw, 3rem)',
  fontWeight: '700',
  color: '#1a1a2e',
  marginBottom: '15px',
  letterSpacing: '-0.02em',
};

const subtitleStyles = {
  color: 'rgba(26, 26, 46, 0.6)',
  fontSize: '1.1rem',
  lineHeight: '1.6',
};

const formStyles = {
  background: '#ffffff',
  borderRadius: '24px',
  padding: '50px',
  border: '1px solid rgba(99, 102, 241, 0.1)',
  boxShadow: '0 10px 50px rgba(99, 102, 241, 0.08)',
};

const inputGroupStyles = {
  marginBottom: '25px',
};

const labelStyles = {
  display: 'block',
  color: 'rgba(26, 26, 46, 0.8)',
  fontSize: '0.95rem',
  fontWeight: '500',
  marginBottom: '10px',
  letterSpacing: '0.02em',
};

const inputStyles = {
  width: '100%',
  padding: '16px 20px',
  background: '#f8f9fc',
  border: '1px solid rgba(99, 102, 241, 0.15)',
  borderRadius: '12px',
  color: '#1a1a2e',
  fontSize: '1rem',
  outline: 'none',
  transition: 'all 0.3s ease',
  boxSizing: 'border-box',
};

const textareaStyles = {
  ...inputStyles,
  minHeight: '150px',
  resize: 'vertical',
  fontFamily: 'inherit',
};

const buttonStyles = {
  width: '100%',
  padding: '18px 40px',
  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  color: '#ffffff',
  fontSize: '1rem',
  fontWeight: '600',
  border: 'none',
  borderRadius: '12px',
  cursor: 'pointer',
  letterSpacing: '0.05em',
  boxShadow: '0 10px 40px rgba(99, 102, 241, 0.3)',
  marginTop: '10px',
};

const successStyles = {
  background: 'rgba(34, 197, 94, 0.1)',
  border: '1px solid rgba(34, 197, 94, 0.3)',
  borderRadius: '12px',
  padding: '20px',
  textAlign: 'center',
  marginBottom: '25px',
};

const successTextStyles = {
  color: '#22c55e',
  fontSize: '1rem',
  fontWeight: '500',
  margin: 0,
};

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    comment: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', comment: '' });
      } else {
        alert('Failed to send message.');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Error connecting to the server.');
    }
  };

  const getInputStyle = (name) => ({
    ...inputStyles,
    border: focused === name 
      ? '1px solid rgba(99, 102, 241, 0.5)' 
      : '1px solid rgba(99, 102, 241, 0.15)',
    boxShadow: focused === name 
      ? '0 0 20px rgba(99, 102, 241, 0.1)' 
      : 'none',
  });

  return (
    <section ref={ref} style={sectionStyles}>
      <motion.div
        style={containerStyles}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          style={headerStyles}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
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
            animate={isInView ? { width: '60px' } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <h2 style={titleStyles}>Contact Us</h2>
          <p style={subtitleStyles}>
            Let's discuss how we can help transform your data into actionable insights.
          </p>
        </motion.div>

        <motion.div
          style={formStyles}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {submitted && (
            <motion.div
              style={successStyles}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <p style={successTextStyles}>
                Thank you! Your message has been sent successfully.
              </p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit}>
            <motion.div
              style={inputGroupStyles}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <label style={labelStyles}>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
                required
                style={getInputStyle('name')}
                placeholder="Your name"
              />
            </motion.div>

            <motion.div
              style={inputGroupStyles}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <label style={labelStyles}>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
                required
                style={getInputStyle('email')}
                placeholder="your@email.com"
              />
            </motion.div>

            <motion.div
              style={inputGroupStyles}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <label style={labelStyles}>Message</label>
              <textarea
                name="comment"
                value={formData.comment}
                onChange={handleChange}
                onFocus={() => setFocused('comment')}
                onBlur={() => setFocused(null)}
                required
                style={{
                  ...textareaStyles,
                  border: focused === 'comment' 
                    ? '1px solid rgba(99, 102, 241, 0.5)' 
                    : '1px solid rgba(99, 102, 241, 0.15)',
                  boxShadow: focused === 'comment' 
                    ? '0 0 20px rgba(99, 102, 241, 0.1)' 
                    : 'none',
                }}
                placeholder="Tell us about your project..."
              />
            </motion.div>

            <motion.button
              type="submit"
              style={buttonStyles}
              whileHover={{ 
                scale: 1.02,
                boxShadow: '0 15px 50px rgba(99, 102, 241, 0.5)'
              }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </section>
  );
}
