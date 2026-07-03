import { useEffect } from 'react';

const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const headingStyle = { color: 'var(--navy)', fontSize: '1.4rem', marginTop: '16px' };
  const subHeadingStyle = { color: 'var(--navy)', fontSize: '1.15rem', marginTop: '8px', fontWeight: 600 as const };
  const listStyle = { paddingLeft: '24px', display: 'flex' as const, flexDirection: 'column' as const, gap: '8px' };

  return (
    <>
      <div className="page-header" style={{ padding: '100px 24px 50px' }}>
        <h1>Privacy Policy</h1>
        <p>Your privacy matters to us. Read how we handle your data.</p>
      </div>

      <div className="section" style={{ minHeight: '60vh' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ color: 'var(--text-secondary)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <p style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>
              Last updated: June 2026
            </p>
            <p>
              The NextGen Youth Transformation Dialogue (NPC Registration Number: 2026/483372/08), trading as "NYTD", is committed to protecting the privacy and personal information of all visitors to our website <strong>nextgenyouth.org.za</strong> and individuals who engage with our programs. This Privacy Policy is drafted in accordance with the <strong>Protection of Personal Information Act, 2013 (POPIA)</strong> of the Republic of South Africa.
            </p>

            <h3 style={headingStyle}>1. Information We Collect</h3>
            <p>We may collect the following categories of personal information:</p>
            <h4 style={subHeadingStyle}>1.1 Information You Provide Directly</h4>
            <ul style={listStyle}>
              <li><strong>Contact information:</strong> Full name, email address, phone number, and physical address when you contact us, submit a form, or register for an event.</li>
              <li><strong>Donation information:</strong> Proof of payment details, bank reference names, and contribution amounts when you donate to NYTD.</li>
              <li><strong>Partnership enquiries:</strong> Organisation name, role/title, and project details when you enquire about partnering with NYTD.</li>
              <li><strong>Event participation:</strong> Registration details, dietary requirements, and accessibility needs for NYTD events and programs.</li>
            </ul>
            <h4 style={subHeadingStyle}>1.2 Information Collected Automatically</h4>
            <ul style={listStyle}>
              <li><strong>Usage data:</strong> Pages visited, time spent on the site, referring URL, browser type, operating system, and device type.</li>
              <li><strong>Cookies:</strong> Small data files stored on your device to improve your browsing experience and analyse website traffic.</li>
              <li><strong>IP address:</strong> Your Internet Protocol address for security and analytics purposes.</li>
            </ul>

            <h3 style={headingStyle}>2. Purpose of Processing</h3>
            <p>We process your personal information for the following lawful purposes:</p>
            <ul style={listStyle}>
              <li><strong>Communication:</strong> To respond to your enquiries, provide information about our programs, and send newsletters or updates you have opted in to receive.</li>
              <li><strong>Donations and Contributions:</strong> To process, acknowledge, and issue receipts for your financial contributions in compliance with the Income Tax Act.</li>
              <li><strong>Program Delivery:</strong> To administer youth development programs, events, workshops, and leadership initiatives.</li>
              <li><strong>Legal Compliance:</strong> To comply with applicable South African laws, regulations, and reporting obligations, including the Non-Profit Organisations Act, 1997.</li>
              <li><strong>Website Improvement:</strong> To analyse website usage patterns and improve user experience, content, and functionality.</li>
              <li><strong>Stakeholder Engagement:</strong> To manage partnerships with government bodies, corporate partners, educational institutions, and community organisations.</li>
            </ul>

            <h3 style={headingStyle}>3. Legal Basis for Processing</h3>
            <p>
              In terms of POPIA, we rely on the following conditions for lawful processing:
            </p>
            <ul style={listStyle}>
              <li><strong>Consent:</strong> Where you have voluntarily provided your personal information (e.g., submitting a contact form or subscribing to communications).</li>
              <li><strong>Legitimate interest:</strong> Where processing is necessary for the operation of our non-profit activities and does not override your rights.</li>
              <li><strong>Contractual obligation:</strong> Where processing is required to deliver services or programs you have registered for.</li>
              <li><strong>Legal obligation:</strong> Where we are required to process information by South African law.</li>
            </ul>

            <h3 style={headingStyle}>4. Sharing of Information</h3>
            <p>
              NYTD does <strong>not sell, trade, or rent</strong> your personal information to third parties. We may share your information only in the following limited circumstances:
            </p>
            <ul style={listStyle}>
              <li><strong>Service providers:</strong> Trusted third-party service providers who assist us with website hosting, email communications, and analytics, bound by confidentiality agreements.</li>
              <li><strong>Legal requirements:</strong> When required by law, regulation, court order, or governmental authority.</li>
              <li><strong>Program partners:</strong> With your explicit consent, we may share relevant information with programme delivery partners (e.g., educational institutions, government departments) for the purpose of delivering youth development initiatives.</li>
            </ul>

            <h3 style={headingStyle}>5. Data Retention</h3>
            <p>
              We retain your personal information only for as long as is necessary for the purposes outlined in this policy, or as required by applicable South African law. Donation records are retained for a minimum of <strong>five (5) years</strong> in compliance with the Income Tax Act. Once the retention period expires, personal information is securely deleted or anonymised.
            </p>

            <h3 style={headingStyle}>6. Your Rights Under POPIA</h3>
            <p>As a data subject under POPIA, you have the right to:</p>
            <ul style={listStyle}>
              <li>Request <strong>access</strong> to the personal information we hold about you.</li>
              <li>Request <strong>correction</strong> of inaccurate or incomplete personal information.</li>
              <li>Request <strong>deletion</strong> of your personal information, subject to legal retention requirements.</li>
              <li><strong>Object</strong> to the processing of your personal information for direct marketing purposes.</li>
              <li><strong>Withdraw consent</strong> where processing is based on your consent.</li>
              <li>Lodge a <strong>complaint</strong> with the Information Regulator of South Africa if you believe your rights have been infringed.</li>
            </ul>

            <h3 style={headingStyle}>7. Cookies Policy</h3>
            <p>
              Our website uses cookies to enhance your browsing experience. Cookies are small text files placed on your device that help us analyse web traffic and customise content. You can choose to accept or decline cookies through your browser settings. Declining cookies may affect your experience on certain parts of our website.
            </p>

            <h3 style={headingStyle}>8. Security Measures</h3>
            <p>
              We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. These measures include encrypted data transmission (SSL/TLS), access controls, regular security assessments, and secure data storage practices. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h3 style={headingStyle}>9. Third-Party Links</h3>
            <p>
              Our website may contain links to external websites operated by third parties. NYTD is not responsible for the privacy practices or content of those websites. We encourage you to review the privacy policies of any third-party sites you visit.
            </p>

            <h3 style={headingStyle}>10. Children's Privacy</h3>
            <p>
              NYTD is committed to protecting the privacy of children. We do not knowingly collect personal information from individuals under the age of 18 without verifiable parental or guardian consent. If we become aware that we have collected personal information from a child without appropriate consent, we will take immediate steps to delete that information.
            </p>

            <h3 style={headingStyle}>11. Changes to This Policy</h3>
            <p>
              NYTD reserves the right to update this Privacy Policy at any time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically to stay informed about how we are protecting your information.
            </p>

            <h3 style={headingStyle}>12. Information Officer</h3>
            <p>
              For any questions, concerns, or requests relating to this Privacy Policy or your personal information, please contact our designated Information Officer:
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

            <p style={{ marginTop: '8px' }}>
              You may also lodge a complaint with the <strong>Information Regulator of South Africa</strong> at <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--green)', fontWeight: 600 }}>inforegulator.org.za</a>.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Privacy;
