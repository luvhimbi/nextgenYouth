import { useEffect } from 'react';

const Terms = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const headingStyle = { color: 'var(--navy)', fontSize: '1.4rem', marginTop: '16px' };
  const listStyle = { paddingLeft: '24px', display: 'flex' as const, flexDirection: 'column' as const, gap: '8px' };

  return (
    <>
      <div className="page-header" style={{ padding: '100px 24px 50px' }}>
        <h1>Terms of Service</h1>
        <p>Please read these terms carefully before using our website.</p>
      </div>

      <div className="section" style={{ minHeight: '60vh' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ color: 'var(--text-secondary)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <p style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>
              Last updated: June 2026
            </p>
            <p>
              Welcome to the official website of the NextGen Youth Transformation Dialogue (NPC Registration Number: 2026/483372/08), trading as "NYTD". By accessing and using this website (<strong>nextgenyouth.org.za</strong>), you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must discontinue use of this website immediately.
            </p>

            <h3 style={headingStyle}>1. Definitions</h3>
            <ul style={listStyle}>
              <li><strong>"NYTD"</strong>, <strong>"we"</strong>, <strong>"us"</strong>, or <strong>"our"</strong> refers to the NextGen Youth Transformation Dialogue, a Non-Profit Company registered in the Republic of South Africa.</li>
              <li><strong>"Website"</strong> refers to nextgenyouth.org.za and all associated pages and subdomains.</li>
              <li><strong>"User"</strong>, <strong>"you"</strong>, or <strong>"your"</strong> refers to any person accessing or using this website.</li>
              <li><strong>"Content"</strong> refers to all text, images, graphics, logos, videos, documents, and other materials published on this website.</li>
              <li><strong>"Services"</strong> refers to the programs, initiatives, events, and activities offered by NYTD.</li>
            </ul>

            <h3 style={headingStyle}>2. Use of the Website</h3>
            <p>By using this website, you agree to the following conditions:</p>
            <ul style={listStyle}>
              <li>You will use this website only for <strong>lawful purposes</strong> and in accordance with these Terms of Service.</li>
              <li>You will not use this website in any way that could <strong>damage, disable, overburden, or impair</strong> the website or interfere with any other party's use of the website.</li>
              <li>You will not attempt to gain <strong>unauthorised access</strong> to any part of the website, other accounts, computer systems, or networks connected to the website.</li>
              <li>You will not use any <strong>automated system</strong>, including robots, spiders, or scrapers, to access the website for any purpose without our express written permission.</li>
              <li>You will not use the website to <strong>transmit or distribute</strong> any harmful, offensive, defamatory, or unlawful content.</li>
            </ul>

            <h3 style={headingStyle}>3. Intellectual Property Rights</h3>
            <p>
              All content on this website, including but not limited to text, graphics, logos, images, audio clips, digital downloads, data compilations, and software, is the property of NYTD or its content suppliers and is protected by <strong>South African and international copyright, trademark, and intellectual property laws</strong>.
            </p>
            <p>You may not, without our prior written consent:</p>
            <ul style={listStyle}>
              <li>Reproduce, duplicate, copy, sell, resell, or exploit any portion of this website.</li>
              <li>Use the NYTD name, logo, or branding for any commercial or unauthorised purpose.</li>
              <li>Modify, create derivative works from, or reverse-engineer any content or software on this website.</li>
            </ul>
            <p>
              Limited, non-commercial use of website content for educational, research, or informational purposes is permitted, provided that proper attribution is given to NYTD and no modifications are made to the original content.
            </p>

            <h3 style={headingStyle}>4. Donations and Financial Contributions</h3>
            <p>When making a financial contribution to NYTD through our website:</p>
            <ul style={listStyle}>
              <li>All donations are <strong>voluntary</strong> and made at the sole discretion of the donor.</li>
              <li>NYTD is a registered Non-Profit Company (NPC) and donations may qualify for <strong>tax deductions</strong> in terms of Section 18A of the Income Tax Act, 1962, subject to NYTD obtaining the necessary approvals from the South African Revenue Service (SARS).</li>
              <li>NYTD reserves the right to <strong>allocate donations</strong> to any of its programmes, initiatives, or operational needs as determined by its Board of Directors, unless a specific allocation has been agreed upon in writing.</li>
              <li>Donors are responsible for ensuring that the <strong>banking details</strong> used for electronic transfers are correct and current as displayed on the website.</li>
              <li>NYTD will issue <strong>acknowledgement of receipt</strong> for all donations received, upon request.</li>
              <li>Donations are <strong>non-refundable</strong> unless made in error, in which case NYTD will make reasonable efforts to process the refund within 30 business days.</li>
            </ul>

            <h3 style={headingStyle}>5. Programme Participation</h3>
            <p>
              Participation in NYTD programmes, workshops, events, and activities may be subject to additional terms, conditions, and eligibility requirements. By registering for any NYTD programme, you agree to:
            </p>
            <ul style={listStyle}>
              <li>Provide <strong>accurate and complete</strong> registration information.</li>
              <li>Comply with all <strong>programme rules, codes of conduct</strong>, and safety guidelines.</li>
              <li>Grant NYTD permission to use <strong>photographs, videos, and testimonials</strong> from events for promotional and reporting purposes, unless you notify us in writing of your objection prior to the event.</li>
            </ul>

            <h3 style={headingStyle}>6. Third-Party Links</h3>
            <p>
              This website may contain links to external websites operated by third parties. These links are provided for your convenience and informational purposes only. NYTD does not endorse, control, or assume responsibility for the content, privacy policies, or practices of any third-party websites. Accessing any linked website is done entirely at your own risk.
            </p>

            <h3 style={headingStyle}>7. Disclaimer of Warranties</h3>
            <p>
              This website and all its content are provided on an <strong>"as is"</strong> and <strong>"as available"</strong> basis. NYTD makes no representations or warranties of any kind, whether express, implied, or statutory, including but not limited to:
            </p>
            <ul style={listStyle}>
              <li>The accuracy, completeness, reliability, or currency of any information on this website.</li>
              <li>The availability, uninterrupted operation, or error-free performance of this website.</li>
              <li>The absence of viruses, malware, or other harmful components.</li>
            </ul>

            <h3 style={headingStyle}>8. Limitation of Liability</h3>
            <p>
              To the maximum extent permitted by South African law, NYTD, its directors, officers, employees, volunteers, and agents shall not be liable for any <strong>direct, indirect, incidental, consequential, special, or punitive damages</strong> arising from or related to:
            </p>
            <ul style={listStyle}>
              <li>Your use of, or inability to use, this website.</li>
              <li>Any errors, omissions, or inaccuracies in the content.</li>
              <li>Any unauthorised access to or use of our servers or personal information.</li>
              <li>Any interruption or cessation of transmission to or from this website.</li>
            </ul>

            <h3 style={headingStyle}>9. Indemnification</h3>
            <p>
              You agree to indemnify, defend, and hold harmless NYTD, its directors, officers, employees, and agents from and against any claims, liabilities, damages, losses, and expenses (including legal fees) arising out of or in any way connected with your use of this website or your violation of these Terms of Service.
            </p>

            <h3 style={headingStyle}>10. Governing Law and Jurisdiction</h3>
            <p>
              These Terms of Service shall be governed by and construed in accordance with the <strong>laws of the Republic of South Africa</strong>. Any disputes arising out of or relating to these terms shall be subject to the exclusive jurisdiction of the courts of the Republic of South Africa, specifically the High Court of South Africa, Gauteng Division, Pretoria.
            </p>

            <h3 style={headingStyle}>11. Severability</h3>
            <p>
              If any provision of these Terms of Service is found to be invalid, illegal, or unenforceable by a court of competent jurisdiction, the remaining provisions shall continue in full force and effect.
            </p>

            <h3 style={headingStyle}>12. Amendments</h3>
            <p>
              NYTD reserves the right to modify, update, or replace these Terms of Service at any time without prior notice. Changes will be effective immediately upon posting on this page. Your continued use of the website following any changes constitutes acceptance of the revised terms. We encourage you to review these terms periodically.
            </p>

            <h3 style={headingStyle}>13. Contact Information</h3>
            <p>
              For any questions, concerns, or notices regarding these Terms of Service, please contact us:
            </p>
            <div style={{
              backgroundColor: 'var(--bg-soft)',
              padding: '20px 24px',
              borderRadius: 'var(--radius-lg)',
              borderLeft: '4px solid var(--green)',
            }}>
              <p style={{ margin: '0 0 4px' }}><strong style={{ color: 'var(--navy)' }}>NextGen Youth Transformation Dialogue NPC</strong></p>
              <p style={{ margin: '0 0 4px' }}>23 Kyalami Blvd, Kyalami Park, Midrand, South Africa</p>
              <p style={{ margin: '0 0 4px' }}>Email: <a href="mailto:info@nextgenyouth.org.za" style={{ color: 'var(--green)', fontWeight: 600 }}>info@nextgenyouth.org.za</a></p>
              <p style={{ margin: 0 }}>Phone: +27 82 298 5157</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Terms;
