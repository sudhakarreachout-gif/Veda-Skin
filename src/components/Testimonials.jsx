import React from 'react';
import { Star, Quote } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const reviews = [
    {
      name: "Mohd Shaizer",
      treatment: "Laser Pigmentation Treatment",
      text: "Experienced excellent results for pigmentation with laser treatment over 6 months; Dr. Sriteja and her staff are incredibly down-to-earth and professional."
    },
    {
      name: "Prasanna Vatapalli",
      treatment: "Acne & Laser Hair Removal",
      text: "Highly recommend for anyone seeking long-lasting results. Had significant reduction in hair thickness and quantity, and my pimples were effectively managed."
    },
    {
      name: "Verified Patient",
      treatment: "GFC Hair Thinning Treatment",
      text: "Dr. Sriteja is extremely patient and explains everything clearly. The clinic hygiene is excellent and the GFC results for my hair thinning were beyond my expectations."
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Patient Stories</p>
          <h2>Real Results, <span>Real Confidence</span></h2>
          
          <div className="gmb-badge">
            <div className="gmb-stars">
              <Star fill="#FBBC04" stroke="#FBBC04" size={20} />
              <Star fill="#FBBC04" stroke="#FBBC04" size={20} />
              <Star fill="#FBBC04" stroke="#FBBC04" size={20} />
              <Star fill="#FBBC04" stroke="#FBBC04" size={20} />
              <Star fill="#FBBC04" stroke="#FBBC04" size={20} />
            </div>
            <div className="gmb-text">
              4.6/5 Average Rating from 78+ Google Reviews
            </div>
          </div>
        </div>

        <div className="testimonials-grid">
          {reviews.map((review, idx) => (
            <div className="testimonial-card" key={idx}>
              <Quote size={40} className="quote-icon" />
              <p className="testimonial-text">"{review.text}"</p>
              <div className="testimonial-author">
                <strong>{review.name}</strong>
                <span>{review.treatment}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
