import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.top = `-${window.scrollY}px`;
    } else {
      const scrollY = document.body.style.top;
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
      window.scrollTo(0, parseInt(scrollY || '0') * -1);
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        <Link to="/" className="navbar-logo">
          <img src="/Logo2.webp" alt="NYTD Logo" width="54" height="54" />
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start' }}>
            <span className="navbar-brand-name" style={{ lineHeight: '1' }}>NYTD</span>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.04em', marginTop: '3px' }}>
              NPC Reg: 2026/483372/08
            </span>
          </div>
        </Link>

        {/* Desktop nav links */}
        <nav className={`navbar-links-desktop`}>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <div className="nav-dropdown" style={{ display: 'flex', alignItems: 'center' }}>
            <span className="nav-dropdown-toggle">
              Our Work
              <svg className="nav-dropdown-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </span>
            <div className="nav-dropdown-menu">
              <Link to="/#what-we-do" className="nav-dropdown-item">
                <div className="nav-dropdown-item-title">
                  What We Do
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </div>
                <div className="nav-dropdown-item-desc">Discover our core programs and interventions for youth development.</div>
              </Link>
              <Link to="/#impact" className="nav-dropdown-item">
                <div className="nav-dropdown-item-title">
                  Impact
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </div>
                <div className="nav-dropdown-item-desc">See the measurable difference we are making across South Africa.</div>
              </Link>
              <Link to="/#partnerships" className="nav-dropdown-item">
                <div className="nav-dropdown-item-title">
                  Partnerships
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </div>
                <div className="nav-dropdown-item-desc">Learn about the ecosystem of stakeholders driving our mission.</div>
              </Link>
            </div>
          </div>
          <Link to="/#contact">Contact</Link>
        </nav>

        <div className="navbar-cta">
          <Link to="/contribute" className="btn" style={{ backgroundColor: 'var(--navy)', color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            Donate
          </Link>
        </div>

        {/* Mobile CTA + Hamburger — only shows on mobile */}
        <div className="navbar-mobile-actions">
          <Link
            to="/contribute"
            className="navbar-mobile-cta"
            onClick={handleLinkClick}
            style={{ backgroundColor: 'var(--navy)', color: '#ffffff' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            Donate
          </Link>
          <button
            className="navbar-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--navy)' }}>
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <>
                <span />
                <span />
                <span />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <div className={`mobile-menu${isOpen ? ' open' : ''}`}>

        <div className="mobile-menu-links">
          <Link to="/" onClick={handleLinkClick}>Home</Link>
          <Link to="/about" onClick={handleLinkClick}>About Us</Link>
          
          <div style={{ padding: '12px 24px 4px', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Our Work</div>
          <Link to="/#what-we-do" onClick={handleLinkClick} style={{ paddingLeft: '32px' }}>What We Do</Link>
          <Link to="/#impact" onClick={handleLinkClick} style={{ paddingLeft: '32px' }}>Impact</Link>
          <Link to="/#partnerships" onClick={handleLinkClick} style={{ paddingLeft: '32px' }}>Partnerships</Link>
          
          <div style={{ height: '1px', background: 'var(--border-light)', margin: '8px 24px' }}></div>
          <Link to="/#contact" onClick={handleLinkClick}>Contact</Link>
        </div>

        <div className="mobile-menu-footer">
          <Link to="/contribute" className="btn mobile-menu-btn" onClick={handleLinkClick} style={{ backgroundColor: 'var(--navy)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            Donate
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
