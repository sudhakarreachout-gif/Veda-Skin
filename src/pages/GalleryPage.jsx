import React, { useEffect } from 'react';
import PageHeader from '../components/PageHeader';

const GalleryPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const categories = [
    { title: "Press Release", img: "/images/gallery_press.png" },
    { title: "Media Gallery", img: "/images/gallery_media.png" },
    { title: "Video Gallery", img: "/images/gallery_video.png" },
    { title: "Testimonials", img: "/images/gallery_testimonials.png" }
  ];

  return (
    <div className="internal-page">
      <PageHeader 
        title="Gallery & Media" 
        subtitle="Explore our clinic events, patient stories, and press coverage."
      />
      <div className="internal-page-container container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {categories.map((cat, idx) => (
            <div key={idx} style={{ position: 'relative', cursor: 'pointer', overflow: 'hidden' }} className="service-card">
              <img src={cat.img} alt={cat.title} style={{ width: '100%', height: '400px', objectFit: 'cover', transition: 'transform 0.5s' }} className="service-image" />
              <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <h3 style={{ color: 'white', fontFamily: 'var(--font-heading)', fontSize: '2rem', fontStyle: 'italic' }}>{cat.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;
