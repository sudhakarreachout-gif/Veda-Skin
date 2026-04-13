import React, { useEffect } from 'react';
import PageHeader from '../components/PageHeader';

const Contact = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="internal-page">
      <PageHeader 
        title="Get in Touch" 
        subtitle="Ready to begin your journey to flawless skin? Contact our concierge to schedule your appointment."
      />
      <div className="internal-page-container container">
        <div style={{ backgroundColor: 'var(--accent-color)', color: 'white', padding: '2rem', textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontStyle: 'italic', marginBottom: '0.5rem', color: 'white' }}>Important Notice</h2>
          <p style={{ fontSize: '1.1rem', letterSpacing: '1px' }}>Kindly call before visiting the clinic to ensure optimal service scheduling.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="service-list-item">
            <h3>Direct Contact</h3>
            <p style={{ marginBottom: '1rem' }}>Speak directly with our front desk to book your consultation or inquire about our services.</p>
            <p><strong>Phone:</strong> <a href="tel:+917075441202" style={{ color: 'var(--accent-color)' }}>+91 7075441202</a> / <a href="tel:07075451202" style={{ color: 'var(--accent-color)' }}>070754 51202</a></p>
            <p><strong>Email:</strong> <a href="mailto:skinvedaclinics@gmail.com">skinvedaclinics@gmail.com</a></p>
          </div>

          <div className="service-list-item">
            <h3>Kondapur / Gachibowli Clinic</h3>
            <p>Camelot Pl, above Vellanki foods, Masjid Banda, Camelot Layout<br/>Gachibowli, Hyderabad, Telangana 500084</p>
          </div>

          <div className="service-list-item">
            <h3>Sanathnagar Clinic</h3>
            <p>2nd floor, FAIRMOUNT FORTUNE ONE, 204, above Max fashion, Czech Colony<br/>Sanath Nagar, Hyderabad, Telangana 500018</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
