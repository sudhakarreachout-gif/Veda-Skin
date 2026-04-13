import React, { useEffect } from 'react';
import PageHeader from '../components/PageHeader';

const Aesthetic = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const services = [
    { title: "Anti-wrinkle Treatment", desc: "Comprehensive approach to smooth fine lines and chronological aging." },
    { title: "Botox Injectables", desc: "Expert administration for dynamic wrinkles and facial contouring." },
    { title: "Dermal Fillers", desc: "Restore volume, enhance lips, and define cheekbones naturally." },
    { title: "Double Chin Treatment", desc: "Targeted lipolytic therapy and skin tightening for a sculpted jawline." }
  ];

  return (
    <div className="internal-page">
      <PageHeader 
        title="Aesthetic & Anti-Aging" 
        subtitle="Artful enhancements and age-defying treatments designed to reveal your best self."
      />
      <div className="internal-page-container container">
        <div className="service-list-grid">
          {services.map((svc, idx) => (
            <div className="service-list-item" key={idx} id={svc.title.split(' ')[0].toLowerCase()}>
              <h3>{svc.title}</h3>
              <p>{svc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Aesthetic;
