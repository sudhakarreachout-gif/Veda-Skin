import React, { useEffect } from 'react';
import PageHeader from '../components/PageHeader';

const Hair = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const services = [
    { title: "Hairloss & Thinning", desc: "Expert assessment and medical management." },
    { title: "Alopecia Areata", desc: "Targeted therapies to stimulate regrowth." },
    { title: "Dandruff", desc: "Clinical solutions for a healthy, flake-free scalp." },
    { title: "Scalp Micropigmentation", desc: "Advanced cosmetic pigmentation for density illusion." },
    { title: "PRP Treatment", desc: "Platelet-rich plasma therapy for natural hair restoration." },
    { title: "Hair Transplantation", desc: "State-of-the-art surgical restoration techniques." }
  ];

  return (
    <div className="internal-page">
      <PageHeader 
        title="Advanced Hair Solutions" 
        subtitle="From clinical trichology to cutting-edge restoration therapies."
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

export default Hair;
