import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ServicesSection.css';

const ServicesSection = () => {
  const services = [
    {
      id: "skin",
      title: "Skin Treatments",
      cat: "Dermatology",
      link: "/skin",
      img: "/images/service_skin.png"
    },
    {
      id: "hair",
      title: "Hair Loss & PRP",
      cat: "Trichology",
      link: "/hair",
      img: "/images/service_hair.png"
    },
    {
      id: "laser",
      title: "Laser Procedures",
      cat: "Advanced Tech",
      link: "/laser",
      img: "/images/service_laser.png"
    },
    {
      id: "aesthetic",
      title: "Anti-Aging & Botox",
      cat: "Aesthetics",
      link: "/aesthetic",
      img: "/images/service_aesthetic.png"
    }
  ];

  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Our Expertise</p>
          <h2>Comprehensive <span>Care</span></h2>
          <p className="subtitle">
            From medical dermatology to advanced lasers and anti-aging injectables, 
            we provide tailored solutions for your unique concerns.
          </p>
        </div>

        <div className="services-grid">
          {services.map((svc) => (
            <Link to={svc.link} className="service-card" key={svc.id}>
              <img src={svc.img} alt={svc.title} className="service-image" />
              <div className="service-overlay">
                <span className="service-cat">{svc.cat}</span>
                <h3 className="service-title">{svc.title}</h3>
                <span className="service-link">View Treatments <ArrowRight size={16} /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
