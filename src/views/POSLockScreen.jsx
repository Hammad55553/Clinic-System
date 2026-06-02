import React, { useState } from 'react';
import { Lock, ShieldAlert, Delete } from 'lucide-react';

export default function POSLockScreen({ role, onUnlock, onBack }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  // Set the standard PINs for security
  const correctPins = {
    receptionist: '1111',
    lady_assistant: '2222',
    doctor: '3333'
  };

  const roleLabels = {
    receptionist: 'Stage 1: Reception Desk Panel',
    lady_assistant: 'Stage 2: Lady Assistant Portal',
    doctor: 'Stage 3: Doctor Cabin Terminal'
  };

  const handleKeyPress = (num) => {
    setError(false);
    if (pin.length < 4) {
      setPin(prev => prev + num);
    }
  };

  const handleBackspace = () => {
    setError(false);
    setPin(prev => prev.slice(0, -1));
  };

  const handleClear = () => {
    setError(false);
    setPin('');
  };

  const handleSubmit = () => {
    const targetPin = correctPins[role];
    if (pin === targetPin) {
      onUnlock(role);
      setPin('');
      setError(false);
    } else {
      setError(true);
      setPin('');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', padding: '20px' }}>
      <div className="clinic-card" style={{ width: '100%', maxWidth: '380px', padding: '30px', border: '1.5px solid #cbd5e1', backgroundColor: '#ffffff', borderRadius: '24px', textAlign: 'center', boxShadow: 'none' }}>
        
        <div style={{ display: 'inline-flex', alignSelf: 'center', backgroundColor: '#e0f2fe', color: '#2563eb', padding: '10px', borderRadius: '50%', marginBottom: '8px' }}>
          <Lock size={22} />
        </div>

        <h3 style={{ fontSize: '18px', fontWeight: '900', color: '#0f172a', margin: '0 0 5px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {roleLabels[role]}
        </h3>
        <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '700', display: 'block', marginBottom: '20px' }}>
          Role Verification Required / سیکیورٹی پن درج کریں
        </span>

        {/* Secure Pin Code display slots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '20px' }}>
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              style={{
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                backgroundColor: pin.length > idx ? '#2563eb' : '#e2e8f0',
                border: '2px solid #cbd5e1',
                transition: 'all 0.1s ease'
              }}
            />
          ))}
        </div>

        {/* Error notification */}
        {error && (
          <div style={{ color: '#dc2626', backgroundColor: '#fee2e2', padding: '8px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '15px' }}>
            <ShieldAlert size={14} />
            <span>Incorrect PIN Code! / غلط سیکیورٹی پن</span>
          </div>
        )}

        {/* POS Keypad Matrix */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '15px' }}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => handleKeyPress(num.toString())}
              style={{ height: '55px', borderRadius: '12px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', color: '#0f172a', fontSize: '20px', fontWeight: '800', cursor: 'pointer', outline: 'none' }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#e2e8f0'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
            >
              {num}
            </button>
          ))}
          
          <button
            type="button"
            onClick={handleClear}
            style={{ height: '55px', borderRadius: '12px', border: '1px solid #cbd5e1', backgroundColor: '#fee2e2', color: '#dc2626', fontSize: '13px', fontWeight: '900', cursor: 'pointer', outline: 'none' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#fecaca'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#fee2e2'}
          >
            CLEAR
          </button>

          <button
            type="button"
            onClick={() => handleKeyPress('0')}
            style={{ height: '55px', borderRadius: '12px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', color: '#0f172a', fontSize: '20px', fontWeight: '800', cursor: 'pointer', outline: 'none' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#e2e8f0'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
          >
            0
          </button>

          <button
            type="button"
            onClick={handleBackspace}
            style={{ height: '55px', borderRadius: '12px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', color: '#475569', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', outline: 'none' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#e2e8f0'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
          >
            <Delete size={20} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={pin.length < 4}
          style={{ width: '100%', padding: '14px', borderRadius: '12px', backgroundColor: pin.length === 4 ? '#2563eb' : '#cbd5e1', color: '#ffffff', fontSize: '15px', fontWeight: '900', border: 'none', cursor: pin.length === 4 ? 'pointer' : 'not-allowed', transition: 'background-color 0.2s' }}
        >
          VERIFY & UNLOCK
        </button>

        <button
          type="button"
          onClick={onBack}
          style={{
            width: '100%',
            padding: '12px',
            marginTop: '10px',
            borderRadius: '12px',
            backgroundColor: '#f1f5f9',
            color: '#475569',
            fontSize: '14px',
            fontWeight: '900',
            border: '1px solid #cbd5e1',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#e2e8f0'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
        >
          ⬅️ CANCEL & GO BACK
        </button>

        <div style={{ marginTop: '15px', fontSize: '10.5px', color: '#94a3b8', fontWeight: 'bold' }}>
          PIN Hints: Recep (1111) • Lady (2222) • Doctor (3333)
        </div>

      </div>
    </div>
  );
}
