import React from 'react';
import './PageHeader.css';

const PageHeader = ({ title, subtitle }) => {
  return (
    <div className="page-header">
      <div className="container" style={{ textAlign: 'center' }}>
        <h1 className="page-title animate-fade-in">{title}</h1>
        {subtitle && <p className="page-subtitle animate-fade-in" style={{ animationDelay: '0.2s' }}>{subtitle}</p>}
      </div>
    </div>
  );
};

export default PageHeader;
