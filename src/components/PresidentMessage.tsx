import { motion } from 'framer-motion';
import { useState } from 'react';

const PresidentMessage = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="president-message" className="section section-president">
      <div className="container">
        <div className="president-layout">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "100px" }}
            transition={{ duration: 0.6 }}
            className="president-card"
          >
            <div className="president-image-wrapper">
              <img src="/President.webp" alt="Prof Vincent Mazibuko" className="president-image" width="540" height="721" loading="lazy" />
              <div className="president-hover-overlay">
                <div className="president-quals">
                  <span className="quals-title">Qualifications</span>
                  <ul>
                    <li><strong>PhD</strong> (Leadership &amp; Management)<br/>Logos University, USA</li>
                    <li><strong>PhD</strong> (Business Project Management)<br/>Nestor University, USA</li>
                    <li><strong>PhD</strong> (Divinity &amp; Christian Leadership)<br/>Ballsbridge University, USA</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="president-caption">
              <h3>Prof Vincent Mazibuko</h3>
              <p>President, NYTD</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="president-content"
          >
            <h2 className="president-title">President's Message</h2>
            <div className="president-text">
              <p>It is my great honour and privilege to welcome you to the official website of the NextGen Youth Transformation Dialogue (NYTD).</p>
              <p>South Africa stands at a defining moment in its history. Our nation is blessed with a vibrant, talented and resilient youth population, yet many young people continue to face significant challenges, including unemployment, inequality, limited opportunities and social instability. At NYTD, we believe these challenges are not barriers to our future—they are a call to action.</p>
              <p>NYTD was founded on the conviction that every young person possesses the potential to become a leader, an innovator, an entrepreneur and an active citizen capable of transforming their community and our nation. Our mission is to empower young people through ethical leadership development, education, skills development, mentorship, entrepreneurship, civic engagement and meaningful dialogue.</p>
              
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.4 }}
                >
                  <p>We are building more than an organisation; we are building a national movement committed to developing a generation of ethical, capable and engaged leaders who will shape South Africa's future with integrity, excellence and compassion.</p>
                  <p>Transformation cannot be achieved by one organisation alone. It requires collaboration among government, the private sector, educational institutions, faith-based organisations, civil society, communities and young people themselves. We therefore invite all stakeholders to partner with us in creating opportunities that unlock potential and inspire hope.</p>
                  <p>Whether you are a young person seeking growth, a volunteer eager to serve, a community leader, a corporate partner, a donor or a policymaker, there is a place for you within the NYTD family. Together, we can create lasting impact and ensure that every young person has the opportunity to realise their full potential.</p>
                  <p>As you explore our website, I encourage you to learn more about our programmes, engage with our initiatives and join us in our mission to empower the next generation and transform South Africa.</p>
                  <p>Together, we can build stronger communities, stronger leaders and a stronger nation.</p>
                  <p>Thank you for visiting, and welcome to the movement.</p>
                  <p className="president-signoff" style={{ marginTop: '24px' }}>
                    <em>"Empowering the Next Generation. Transforming South Africa."</em>
                  </p>
                </motion.div>
              )}
              
              <button 
                onClick={() => setIsExpanded(!isExpanded)} 
                className="btn btn-outline" 
                style={{ marginTop: '16px' }}
              >
                {isExpanded ? 'Show Less' : 'Read More'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PresidentMessage;
