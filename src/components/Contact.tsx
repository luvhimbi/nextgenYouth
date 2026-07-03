import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import ReCAPTCHA from 'react-google-recaptcha';
import Swal from 'sweetalert2';

const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'submitting'>('idle');
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const token = recaptchaRef.current?.getValue();
    
    if (!token) {
      Swal.fire({
        title: 'Verification Required',
        text: 'Please check the box to confirm you are human.',
        icon: 'warning',
        confirmButtonColor: 'var(--navy)'
      });
      return;
    }

    setStatus('submitting');
    
    // Construct form data for Web3Forms
    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    
    // Add Web3Forms required access key and the recaptcha token
    const json = JSON.stringify({
      ...object,
      access_key: "YOUR_ACCESS_KEY_HERE", // User will replace this
      subject: "New Contact from NextGen Youth Transformation Dialogue",
      from_name: "NYTD Website",
      "g-recaptcha-response": token,
    });

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      });
      
      const resData = await res.json();
      
      if (resData.success) {
        setStatus('idle');
        form.reset();
        recaptchaRef.current?.reset();
        Swal.fire({
          title: 'Message Sent!',
          text: 'Thank you for reaching out. Our team will get back to you shortly.',
          icon: 'success',
          confirmButtonColor: 'var(--green)'
        });
      } else {
        console.error("Web3Forms Error:", resData);
        setStatus('idle');
        Swal.fire({
          title: 'Oops...',
          text: resData.message || "Something went wrong. Please try again.",
          icon: 'error',
          confirmButtonColor: 'var(--navy)'
        });
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      setStatus('idle');
      Swal.fire({
        title: 'Network Error',
        text: 'Please check your connection and try again later.',
        icon: 'error',
        confirmButtonColor: 'var(--navy)'
      });
    }
  };

  return (
    <section id="contact" className="section" style={{ position: 'relative', backgroundColor: 'var(--bg)' }}>
      {/* Custom Brand Wave Divider */}
      <div className="custom-shape-divider-top" style={{ position: 'absolute', top: 0, left: 0, width: '100%', overflow: 'hidden', lineHeight: 0, transform: 'translateY(-99%)', zIndex: 10 }}>
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ position: 'relative', display: 'block', width: 'calc(100% + 1.3px)', height: '64px', transform: 'rotate(180deg)' }}>
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".15" fill="var(--navy)"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".3" fill="var(--navy)"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="var(--bg)"></path>
        </svg>
      </div>
      <div className="container" style={{ paddingTop: '20px', paddingBottom: 'clamp(60px, 10vw, 100px)' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "100px" }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">Get In Touch</span>

          <h2 className="section-title">Contact Us</h2>
          <p className="section-desc">
            Have questions or want to partner with NYTD? We would love to hear
            from you. Reach out to us and let's work together to empower
            South Africa's youth.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="contact-layout"
        >
          {/* Top Row: Cards */}
          <div className="contact-info-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '48px' }}>
            {/* Address */}
            <div className="contact-card" style={{ padding: '24px 20px', gap: '12px' }}>
              <div className="contact-icon navy" style={{ width: '48px', height: '48px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div className="contact-text">
                <h3 style={{ fontSize: '1.05rem', marginBottom: '4px' }}>Headquarters</h3>
                <p style={{ fontSize: '0.9rem' }}>23 Kyalami Blvd, Kyalami Park</p>
                <p style={{ fontSize: '0.9rem' }}>Midrand, South Africa</p>
              </div>
            </div>

            {/* Phones */}
            <div className="contact-card" style={{ padding: '24px 20px', gap: '12px' }}>
              <div className="contact-icon navy" style={{ width: '48px', height: '48px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div className="contact-text">
                <h3 style={{ fontSize: '1.05rem', marginBottom: '4px' }}>Call Us</h3>
                <p style={{ fontSize: '0.9rem' }}>+27 82 298 5157</p>
                <p style={{ fontSize: '0.9rem' }}>+27 73 859 4768</p>
                <p style={{ fontSize: '0.9rem' }}>+27 60 206 3658</p>
              </div>
            </div>

            {/* Email */}
            <div className="contact-card" style={{ padding: '24px 20px', gap: '12px' }}>
              <div className="contact-icon navy" style={{ width: '48px', height: '48px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <div className="contact-text">
                <h3 style={{ fontSize: '1.05rem', marginBottom: '4px' }}>Drop an Email</h3>
                <p style={{ fontSize: '0.9rem' }}>info@nextgenyouth.org.za</p>
              </div>
            </div>
          </div>
            
          {/* Middle Row: Form */}
          <div className="contact-form-container">
            <h3>Send us a message</h3>
            <form onSubmit={handleSubmit}>
              {/* Botpoison/Honeypot for extra protection on Web3Forms */}
              <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
              
              <div className="contact-form-row">
                <div className="contact-form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="name">Full Name *</label>
                  <input type="text" id="name" name="name" className="contact-form-control" placeholder="John Doe" required />
                </div>
                <div className="contact-form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="email">Email Address *</label>
                  <input type="email" id="email" name="email" className="contact-form-control" placeholder="john@example.com" required />
                </div>
              </div>
              <div className="contact-form-group">
                <label htmlFor="message">Message *</label>
                <textarea id="message" name="message" className="contact-form-control" required rows={5} placeholder="How can we help you?"></textarea>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', margin: '24px 0', overflow: 'hidden' }}>
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey="6LfeMTUtAAAAAEb8WU88KzaoPE2ZRekUHAzlolyH"
                />
              </div>
              <div style={{ textAlign: 'center' }}>
                <button type="submit" disabled={status === 'submitting'} className="btn" style={{ minWidth: '200px', backgroundColor: 'var(--navy)', color: '#fff', fontSize: '1.05rem' }}>
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
          
          <div className="contact-map">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3586.1364234057865!2d28.067332!3d-25.9961633!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e9571060934bb61%3A0xc4eb1f07ea3b71db!2s23%20Kyalami%20Blvd%2C%20Kyalami%20Park%2C%20Midrand%2C%201684%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1717000000000!5m2!1sen!2sus" 
              width="100%" 
              height="500" 
              title="NextGen Youth Transformation Dialogue Headquarters Map"
              style={{ border: 0, display: 'block' }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
