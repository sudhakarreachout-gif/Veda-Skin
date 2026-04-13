import React, { useEffect } from 'react';
import PageHeader from '../components/PageHeader';

const About = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="internal-page">
      <PageHeader 
        title="Dr. Sriteja" 
        subtitle="Internationally trained, award-winning dermatologist leading the vision at Skin Veda Clinics."
      />
      <div className="internal-page-container container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <img 
              src="/images/dr_sriteja.png" 
              alt="Dr. Sriteja Medical Professional" 
              style={{ width: '100%', borderRadius: '0', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }} 
            />
          </div>
          <div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginBottom: '1.5rem', fontStyle: 'italic' }}>
              Excellence in <span style={{color: 'var(--accent-color)'}}>Aesthetic Medicine</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
              Skin Veda Clinics is a premier dermatology practice dedicated to providing state-of-the-art solutions for skin, hair, and aesthetic wellness. Dr. Sriteja Vemulapalli brings over 11+ years of extensive experience in diagnosing and managing complex skin and hair disorders.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.8', marginBottom: '2rem' }}>
              Having trained in aesthetic and cosmetic dermatology under some of the top doctors in India, Dr. Sriteja combines advanced clinical knowledge with world-class, cutting-edge technology. Our clinic is recognized for delivering optimum results in a highly premium, hygienic environment.
            </p>
            
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <div style={{ width: '8px', height: '8px', backgroundColor: 'var(--accent-color)', borderRadius: '50%' }}></div>
                Specialized Trichology
              </li>
              <li style={{ marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <div style={{ width: '8px', height: '8px', backgroundColor: 'var(--accent-color)', borderRadius: '50%' }}></div>
                Vitiligo Management
              </li>
              <li style={{ marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <div style={{ width: '8px', height: '8px', backgroundColor: 'var(--accent-color)', borderRadius: '50%' }}></div>
                Advanced Laser Protocols
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
