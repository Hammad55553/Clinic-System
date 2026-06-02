import React from 'react';

export default function LetterheadHeader() {
  return (
    <div className="prescription-header">
      <div className="dr-info-left">
        <div style={{ display: 'flex', alignItems: 'center', gap: '2px', marginBottom: '4px' }}>
          <img src="/tethoscope.png?v=2" style={{ height: '32px', width: 'auto', objectFit: 'contain', marginLeft: '-8px' }} alt="Stethoscope" />
          <h2 className="dr-name-heading" style={{ margin: 0 }}>DR. ZAIN ALI</h2>
        </div>
        <p className="dr-degree">MBBS, MCPS (Medicine)</p>
        <p className="dr-degree">FCPS (Gastroenterology)</p>
        <p style={{ fontSize: '10px', color: '#475569', margin: '3px 0 1px', fontWeight: '800' }}>Ex-Senior Registrar Medicine & Gastroenterology</p>
        <p style={{ fontSize: '9.5px', color: '#475569', margin: '1px 0', fontWeight: '800', lineHeight: '120%' }}>Member Pakistan Society of Gastroenterology & GI Endoscopy</p>
      </div>

      <div className="cpsp-logo-middle">
        <img src="/logo.png?v=5" className="cpsp-logo-img" alt="Dr. Zain Gastroenterology Clinic" />
      </div>

      <div className="dr-specs-right">
        <span className="specs-clinic-title">Dr. Zain Gastroenterology Clinic</span>
        <ul className="specs-list">
          <li>Physician & Gastroenterologist</li>
          <li>Advance GI Endoscopy & ERCP Specialist</li>
          <li>Liver, Gallbladder & Pancreatic Diseases</li>
          <li>Treatment of GERD, IBS, IBD & Ulcers</li>
        </ul>
      </div>
    </div>
  );
}
