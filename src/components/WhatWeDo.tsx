import { motion } from 'framer-motion';

const WhatWeDo = () => {
  return (
    <section id="what-we-do" className="section" style={{ position: 'relative', backgroundColor: 'var(--bg-soft)' }}>
      {/* Custom Brand Wave Divider */}
      <div className="custom-shape-divider-top" style={{ position: 'absolute', top: 0, left: 0, width: '100%', overflow: 'hidden', lineHeight: 0, transform: 'translateY(-99%)', zIndex: 10 }}>
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ position: 'relative', display: 'block', width: 'calc(100% + 1.3px)', height: '64px', transform: 'rotate(180deg)' }}>
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".15" fill="var(--green)"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".3" fill="var(--green)"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="var(--bg-soft)"></path>
        </svg>
      </div>
      <div className="container" style={{ paddingTop: '20px' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "100px" }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">Our Programs</span>

          <h2 className="section-title">What We Do</h2>
          <p className="section-desc">
            Driving impact through strategic collaboration and comprehensive youth programs.
          </p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bento-grid"
        >
          <div className="card" style={{ backgroundColor: 'var(--green-tint)', borderLeft: '4px solid var(--green)' }}>
            <div className="card-header">
              <div className="card-icon green">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <h3>Leadership Development</h3>
            </div>
            <p>
              Developing ethical, responsible, and visionary youth leaders. By equipping young minds with critical thinking and governance skills, we are building the next generation of societal change-makers capable of guiding South Africa toward a brighter future.
            </p>
          </div>
          <div className="card" style={{ backgroundColor: 'var(--green-tint)', borderLeft: '4px solid var(--green)' }}>
            <div className="card-header">
              <div className="card-icon gold">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                  <path d="M8 21h8"/>
                  <path d="M12 17v4"/>
                </svg>
              </div>
              <h3>Employability and Skills</h3>
            </div>
            <p>
              Bridging the gap between education and employment. We provide practical skills training, mentorship, and career readiness programs that directly combat youth unemployment and prepare candidates to meaningfully contribute to the modern workforce.
            </p>
          </div>
          <div className="card" style={{ backgroundColor: 'var(--bg-muted)', borderLeft: '4px solid var(--navy)' }}>
            <div className="card-header">
              <div className="card-icon red">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="2" x2="12" y2="6"/>
                  <line x1="12" y1="18" x2="12" y2="22"/>
                  <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/>
                  <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
                  <line x1="2" y1="12" x2="6" y2="12"/>
                  <line x1="18" y1="12" x2="22" y2="12"/>
                  <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/>
                  <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
                </svg>
              </div>
              <h3>Entrepreneurship and Innovation</h3>
            </div>
            <p>
              Transforming job seekers into job creators. We nurture youth startup ecosystems by providing aspiring entrepreneurs with the business acumen, strategic guidance, and mentorship required to launch sustainable enterprises and drive economic inclusion.
            </p>
          </div>
          <div className="card" style={{ backgroundColor: 'var(--bg-soft)', borderLeft: '4px solid var(--green)' }}>
            <div className="card-header">
              <div className="card-icon blue">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </div>
              <h3>Community Development</h3>
            </div>
            <p>
              Driving grassroots transformation. We empower local youth to lead initiatives that solve specific socio-economic challenges within their own communities, improving social well-being from the ground up and creating lasting, sustainable impact.
            </p>
          </div>
          <div className="card" style={{ backgroundColor: 'var(--bg-muted)', borderLeft: '4px solid var(--navy)' }}>
            <div className="card-header">
              <div className="card-icon navy">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </div>
              <h3>Research and Advocacy</h3>
            </div>
            <p>
              Shaping the policies of tomorrow. Through rigorous, evidence-based research and strategic dialogue with stakeholders, we advocate for youth-centered policies that dismantle systemic barriers and create a fair, inclusive economy.
            </p>
          </div>
          <div className="card" style={{ backgroundColor: 'var(--green-tint)', borderLeft: '4px solid var(--green)' }}>
            <div className="card-header">
              <div className="card-icon blue">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                  <line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                  <polyline points="16 8 12 12 8 8"/>
                </svg>
              </div>
              <h3>Digital Inclusion</h3>
            </div>
            <p>
              Equipping youth for the 4th Industrial Revolution. We drive digital literacy initiatives and tech-skill programs to ensure young people from disadvantaged backgrounds are not left behind in the modern digital economy.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "100px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ textAlign: 'center', marginTop: '48px' }}
        >
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '1.05rem' }}>
            Want to support these programs?
          </p>
          <a href="/contribute" className="btn btn-outline" style={{
            fontSize: '1rem',
            padding: '12px 32px',
            borderRadius: '50px'
          }}>Contribute</a>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatWeDo;
