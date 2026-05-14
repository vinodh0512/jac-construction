import { motion, type Variants } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaFacebookF, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import "./ContactPro.css";

export default function ContactPro() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="contact-pro">
      <div className="contact-background-elements">
        <div className="glow-circle top-left"></div>
        <div className="glow-circle bottom-right"></div>
      </div>
      
      <div className="contact-wrapper">

        {/* LEFT SIDE: Info */}
        <motion.div 
          className="contact-left"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="tag-container">
            <span className="tag-line"></span>
            <p className="tag">GET IN TOUCH</p>
          </motion.div>

          <motion.h1 variants={itemVariants}>
            Let’s Build <br />
            <span>Something Great</span>
          </motion.h1>

          <motion.p className="desc" variants={itemVariants}>
            From concept to completion, we deliver high-quality construction
            solutions tailored to your vision. Reach out to our team of experts today.
          </motion.p>

          <motion.div className="contact-details" variants={containerVariants}>
            <motion.div className="detail-item" variants={itemVariants}>
              <div className="detail-icon">
                <FaPhoneAlt />
              </div>
              <div className="detail-text">
                <span>Phone</span>
                <p><a href="tel:+916381737399">+91 63817 37399</a></p>
              </div>
            </motion.div>

            <motion.div className="detail-item" variants={itemVariants}>
              <div className="detail-icon">
                <FaEnvelope />
              </div>
              <div className="detail-text">
                <span>Email</span>
                <p><a href="mailto:jaccreationhouse@gmail.com">jaccreationhouse@gmail.com</a></p>
              </div>
            </motion.div>

            <motion.div className="detail-item" variants={itemVariants}>
              <div className="detail-icon">
                <FaMapMarkerAlt />
              </div>
              <div className="detail-text">
                <span>Location</span>
                <p>Erode, Tamil Nadu, India</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="social-links-contact" variants={itemVariants}>
            <p>Follow our work:</p>
            <div className="social-icons-wrapper">
              <a href="#" className="social-btn"><FaFacebookF /></a>
              <a href="#" className="social-btn"><FaInstagram /></a>
              <a href="#" className="social-btn"><FaLinkedinIn /></a>
            </div>
          </motion.div>

        </motion.div>

        {/* RIGHT SIDE: Form */}
        <motion.div 
          className="contact-card"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <div className="contact-card-header">
            <h3>Request a Free Quote</h3>
            <p>Fill out the form and we'll get back to you within 24 hours.</p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="modern-form">
            <div className="form-group">
              <input type="text" id="name" required placeholder=" " />
              <label htmlFor="name">Full Name</label>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <input type="email" id="email" required placeholder=" " />
                <label htmlFor="email">Email Address</label>
              </div>
              <div className="form-group">
                <input type="tel" id="phone" required placeholder=" " />
                <label htmlFor="phone">Phone Number</label>
              </div>
            </div>

            <div className="form-group">
              <textarea id="details" rows={4} required placeholder=" "></textarea>
              <label htmlFor="details">Project Details</label>
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-btn">
                Send Message <span className="btn-arrow">→</span>
              </button>
              
              <a 
                href="https://wa.me/916381737399" 
                className="whatsapp-btn" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="wa-icon"/> Chat on WhatsApp
              </a>
            </div>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
