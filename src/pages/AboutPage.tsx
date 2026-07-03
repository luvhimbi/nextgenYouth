import About from '../components/About';
import PresidentMessage from '../components/PresidentMessage';
import BoardOrganogram from '../components/BoardOrganogram';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  return (
    <>
      <div className="page-header" style={{
        background: 'linear-gradient(to bottom, rgba(27, 31, 59, 0.8), rgba(27, 31, 59, 0.9)), url("/About image.webp") center/cover no-repeat',
        padding: '100px 24px 50px',
        textAlign: 'center',
        position: 'relative'
      }}>

        <h1 style={{
          color: '#ffffff',
          fontFamily: 'var(--font-anchor)',
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          marginBottom: '16px'
        }}>About NYTD</h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Uniting stakeholders to create opportunities and drive sustainable youth development.
        </p>
      </div>
      
      <About />
      <PresidentMessage />
      <BoardOrganogram />
      
      <section className="section section-cta" style={{ backgroundColor: 'var(--bg-muted)', padding: '60px 24px' }}>
        <div className="container">
          <div style={{
            background: 'var(--navy)',
            borderRadius: 'var(--radius-xl)',
            padding: '50px 20px',
            boxShadow: 'var(--shadow-lg)',
            maxWidth: '1000px',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <h2 style={{ color: '#ffffff', marginBottom: '20px', fontSize: 'clamp(2rem, 5vw, 2.8rem)' }}>Ready to Make an Impact?</h2>
            <p style={{ maxWidth: '650px', margin: '0 auto 36px', color: 'rgba(255,255,255,0.85)', fontSize: '1.15rem', lineHeight: '1.7' }}>
              Join us in empowering the next generation of leaders. Whether you want to partner with us or participate in our programs, we'd love to hear from you.
            </p>
            <Link to="/contribute" className="btn btn-white" style={{ 
              fontSize: '1.1rem', 
              padding: '16px 32px',
              borderRadius: '50px',
              whiteSpace: 'nowrap'
            }}>Contribute</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
