import React, { useEffect } from 'react';
import PageHeader from '../components/PageHeader';

const Skin = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const services = [
    { title: "Acne & Scars", desc: "Advanced laser and peel therapies for clear skin." },
    { title: "Pigmentation & Tanning", desc: "Targeted treatments for uneven skin tone." },
    { title: "Open Pores & Freckles", desc: "Refine skin texture and diminish spots." },
    { title: "Dark Circles", desc: "Rejuvenate the delicate under-eye area." },
    { title: "Fungal & Nail Infections", desc: "Medical dermatology solutions." },
    { title: "Moles, Warts, Skin Tags", desc: "Safe and minimal-scarring removals." },
    { title: "Keloids & Psoriasis", desc: "Symptom management and deep care." },
    { title: "Eczema & Allergy", desc: "Soothing therapies for sensitive skin barriers." },
    { title: "Chemical Peels & Medi-facials", desc: "Bespoke facial rejuvenation." },
    { title: "Bridal Packages", desc: "Comprehensive skin prep for your big day." }
  ];

  return (
    <div className="internal-page">
      <PageHeader 
        title="Skin Treatments" 
        subtitle="Comprehensive medical and cosmetic dermatology solutions tailored for optimal skin health."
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

export default Skin;
