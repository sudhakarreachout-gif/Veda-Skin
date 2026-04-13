import React, { useEffect } from 'react';
import PageHeader from '../components/PageHeader';

const Laser = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const services = [
    { title: "Laser Hair Removal", desc: "Painless, permanent reduction with advanced diode technology." },
    { title: "Pigmentation Laser", desc: "Target deeply rooted pigmentation and melasma." },
    { title: "Acne Scar Resurfacing", desc: "Fractional and CO2 lasers to smooth and refine skin." },
    { title: "Skin Tightening", desc: "Non-invasive lifting and collagen stimulation." },
    { title: "Tattoo Removal", desc: "Safe, multi-color ink breakdown with Q-switched lasers." }
  ];

  return (
    <div className="internal-page">
      <PageHeader 
        title="Laser Procedures" 
        subtitle="Unparalleled precision in cosmetic laser treatments using the latest international technology."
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

export default Laser;
