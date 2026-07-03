import { motion } from 'framer-motion';

const ContributePage = () => {
  return (
    <>
      <div className="page-header" style={{
        background: 'linear-gradient(to bottom, rgba(27, 31, 59, 0.8), rgba(27, 31, 59, 0.9)), url("/contribute image.webp") center/cover no-repeat',
        position: 'relative'
      }}>
        <h1>Contribute</h1>
      </div>

      <section className="section" style={{ backgroundColor: 'var(--bg-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(60px, 8vw, 100px) 0' }}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "100px" }}
            style={{
              backgroundColor: '#ffffff',
              padding: 'clamp(32px, 5vw, 60px) clamp(20px, 4vw, 40px)',
              borderRadius: 'var(--radius-xl)',
              boxShadow: 'var(--shadow-md)',
              border: '1px solid var(--border-light)',
              borderTop: '4px solid var(--gold)',
              textAlign: 'center',
              maxWidth: '680px',
              margin: '0 auto'
            }}
          >
            <div style={{ width: 'clamp(56px, 8vw, 80px)', height: 'clamp(56px, 8vw, 80px)', margin: '0 auto 20px', color: 'var(--green)', backgroundColor: 'var(--green-tint)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </div>
            
            <h2 style={{ color: 'var(--navy)', marginBottom: '16px', fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>Partner With Us</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 'clamp(24px, 4vw, 40px)', fontSize: 'clamp(0.92rem, 2.5vw, 1.1rem)', lineHeight: '1.6' }}>
              While we are finalizing our secure online payment gateway, your support remains incredibly valuable. We welcome contributions, sponsorships, and resources to help drive our youth empowerment initiatives across South Africa.
            </p>

          </motion.div>
        </div>
      </section>

      <section className="section" style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--navy)', color: 'white', padding: 'clamp(60px, 8vw, 120px) 16px clamp(48px, 6vw, 100px)', textAlign: 'center' }}>
        {/* Custom Brand Wave Divider */}
        <div className="custom-shape-divider-top" style={{ position: 'absolute', top: 0, left: 0, width: '100%', overflow: 'hidden', lineHeight: 0 }}>
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ position: 'relative', display: 'block', width: 'calc(100% + 1.3px)', height: '64px' }}>
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".15" fill="var(--green)"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".3" fill="var(--green)"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="var(--bg-soft)"></path>
          </svg>
        </div>

        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "100px" }}
            style={{ maxWidth: '700px', margin: '0 auto' }}
          >
            <h2 style={{ color: 'white', marginBottom: '16px', fontSize: 'clamp(1.5rem, 5vw, 2.5rem)' }}>Ready to make an impact?</h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: 'clamp(24px, 4vw, 40px)', fontSize: 'clamp(0.9rem, 3vw, 1.15rem)', lineHeight: '1.7' }}>
              Please reach out to our team directly. We will gladly provide you with the necessary details to contribute or sponsor a programme.
            </p>
            <a href="mailto:info@nextgenyouth.org.za" className="btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--green)', color: 'white', fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', padding: 'clamp(12px, 2vw, 16px) clamp(24px, 4vw, 40px)', borderRadius: '50px', width: 'auto' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              Contact Us to Contribute
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default ContributePage;
