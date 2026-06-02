import React from 'react';

export default function PatientMetadataGrid({ patient, isCompleted = false }) {
  if (!patient) return null;
  return (
    <div className="prescription-metadata-grid" style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '6px 20px', borderTop: '1.5px solid #2563EB', borderBottom: '1.5px solid #2563EB', padding: '8px 0', marginTop: '8px', marginBottom: '12px', background: 'transparent', borderLeft: 'none', borderRight: 'none', borderRadius: '0' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ display: 'flex', fontSize: '11px', lineHeight: '130%', color: '#000', alignItems: 'center' }}>
          <span style={{ width: '90px', fontWeight: '800', color: '#475569' }}>Patient Name</span>
          <span style={{ width: '15px', fontWeight: '800', color: '#475569' }}>:</span>
          <span style={{ fontWeight: '900', color: '#000' }}>{patient.name}</span>
        </div>
        <div style={{ display: 'flex', fontSize: '11px', lineHeight: '130%', color: '#000', alignItems: 'center' }}>
          <span style={{ width: '90px', fontWeight: '800', color: '#475569' }}>Age / Sex</span>
          <span style={{ width: '15px', fontWeight: '800', color: '#475569' }}>:</span>
          <span style={{ fontWeight: '900', color: '#000' }}>{patient.age}y / {patient.gender}</span>
        </div>
        <div className="slip-no-print" style={{ display: 'flex', fontSize: '11px', lineHeight: '130%', color: '#000', alignItems: 'center' }}>
          <span style={{ width: '90px', fontWeight: '800', color: '#475569' }}>Token No</span>
          <span style={{ width: '15px', fontWeight: '800', color: '#475569' }}>:</span>
          <span style={{ fontWeight: '900', color: '#000' }}>{patient.token}</span>
        </div>
        <div style={{ display: 'flex', fontSize: '11px', lineHeight: '130%', color: '#000', alignItems: 'center' }}>
          <span style={{ width: '90px', fontWeight: '800', color: '#475569' }}>Date / Time</span>
          <span style={{ width: '15px', fontWeight: '800', color: '#475569' }}>:</span>
          <span style={{ fontWeight: '700', color: '#000' }}>
            {new Date().toLocaleDateString()} <span style={{ fontSize: '10px', color: '#475569', marginLeft: '6px', fontWeight: '900' }}>• {patient.timeIn}</span>
          </span>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ display: 'flex', fontSize: '11px', lineHeight: '130%', color: '#000', alignItems: 'center' }}>
          <span style={{ width: '60px', fontWeight: '800', color: '#475569' }}>BP</span>
          <span style={{ width: '15px', fontWeight: '800', color: '#475569' }}>:</span>
          <span style={{ fontWeight: '900', color: '#000' }}>{patient.bp} <span style={{ fontSize: '9px', color: '#64748b', fontWeight: 'normal' }}>mmHg</span></span>
        </div>
        <div style={{ display: 'flex', fontSize: '11px', lineHeight: '130%', color: '#000', alignItems: 'center' }}>
          <span style={{ width: '60px', fontWeight: '800', color: '#475569' }}>Weight</span>
          <span style={{ width: '15px', fontWeight: '800', color: '#475569' }}>:</span>
          <span style={{ fontWeight: '900', color: '#000' }}>{patient.weight} <span style={{ fontSize: '9px', color: '#64748b', fontWeight: 'normal' }}>{isCompleted ? 'Kg' : 'kg'}</span></span>
        </div>
        <div style={{ display: 'flex', fontSize: '11px', lineHeight: '130%', color: '#000', alignItems: 'center' }}>
          <span style={{ width: '60px', fontWeight: '800', color: '#475569' }}>Temp</span>
          <span style={{ width: '15px', fontWeight: '800', color: '#475569' }}>:</span>
          <span style={{ fontWeight: '900', color: '#000' }}>{patient.temperature} <span style={{ fontSize: '9px', color: '#64748b', fontWeight: 'normal' }}>°F</span></span>
        </div>
        {isCompleted && patient.phone && (
          <div style={{ display: 'flex', fontSize: '11px', lineHeight: '130%', color: '#000', alignItems: 'center' }}>
            <span style={{ width: '60px', fontWeight: '800', color: '#475569' }}>Contact</span>
            <span style={{ width: '15px', fontWeight: '800', color: '#475569' }}>:</span>
            <span style={{ fontWeight: '900', color: '#000' }}>{patient.phone}</span>
          </div>
        )}
      </div>
    </div>
  );
}
