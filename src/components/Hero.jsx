import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-bg"></div>
      
      <div className="container" style={{ display: 'flex', width: '100%', position: 'relative' }}>
        <div className="hero-content animate-fade-in">
          <span className="hero-eyebrow">Award-Winning Dermatology</span>
          <h1 className="hero-title">
            The Science of <span>Flawless Skin</span>
          </h1>
          <p className="hero-description">
            Experience the pinnacle of aesthetic medicine with Dr. Sriteja. 
            A women-owned clinic providing comprehensive, cutting-edge solutions 
            for your skin, hair, and aesthetic wellness.
          </p>
          
          <div className="hero-actions">
            <a href="tel:+917075441202" className="btn-primary">
              Book Consultation <ArrowRight size={18} />
            </a>
            <a href="#services" className="btn-secondary" style={{ border: 'none', borderBottom: '1px solid var(--text-primary)' }}>
              Explore Services
            </a>
          </div>
        </div>
      </div>

      <div className="hero-image-wrapper animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <img 
          src="/images/hero.png" 
          alt="Premium Dermatology Treatment" 
          className="hero-image"
        />
      </div>

      <div className="hero-stats">
        <div className="stat-item">
          <span className="stat-num">2000+</span>
          <span className="stat-label">Happy Clients</span>
        </div>
        <div className="stat-item">
          <span className="stat-num">25+</span>
          <span className="stat-label">Awards Won</span>
        </div>
        <div className="stat-item">
          <span className="stat-num">100+</span>
          <span className="stat-label">Publications</span>
        </div>
        <div className="stat-item">
          <span className="stat-num">750+</span>
          <span className="stat-label">Treatments</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
