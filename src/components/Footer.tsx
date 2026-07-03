import { Link } from 'react-router-dom';

const Footer = () => {

  return (
    <footer className="footer" style={{ position: 'relative' }}>
      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-brand-row">
              <img src="/Logo2.webp" alt="NYTD Logo" width="52" height="52" loading="lazy" />
              <div className="footer-brand-text">
                <span className="footer-brand-name">
                  NYTD
                </span>
                <span className="footer-npc">
                  NPC Reg: 2026/483372/08
                </span>
              </div>
            </div>
            <p>
              The NextGen Youth Transformation Dialogue is a national platform
              dedicated to advancing youth empowerment, leadership development,
              employability, entrepreneurship and socio-economic transformation.
            </p>
          </div>
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/about">About NYTD</Link></li>
              <li><Link to="/#what-we-do">What We Do</Link></li>
              <li><Link to="/#impact">Our Impact</Link></li>
              <li><Link to="/#partnerships">Partnerships</Link></li>
            </ul>
          </div>
          <div className="footer-links">
            <h3>Connect</h3>
            <ul>
              <li><Link to="/#contact">Contact Us</Link></li>
              <li><a href="mailto:info@nextgenyouth.org.za">Email Us</a></li>
              <li><Link to="/contribute">Contribute</Link></li>
            </ul>
            <div className="social-icons" style={{ display: 'flex', gap: '16px', marginTop: '20px' }}>
              <a href="#" aria-label="Facebook" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(27, 31, 59, 0.08)', color: 'var(--navy)', transition: 'all 0.3s ease' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(27, 31, 59, 0.08)', color: 'var(--navy)', transition: 'all 0.3s ease' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} NextGen Youth Transformation Dialogue. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
