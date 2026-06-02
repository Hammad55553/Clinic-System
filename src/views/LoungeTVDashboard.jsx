import React from 'react';
import { Tv, Bell } from 'lucide-react';

export default function LoungeTVDashboard({ patients }) {
  // Get all active waiting patients (Doctor Queue + Lady Assistant Queue)
  const activeDocQueue = patients.filter(p => p.stage === 'Doctor Queue');
  const activeLadyQueue = patients.filter(p => p.stage === 'Lady Assistant Queue');
  
  // The first patient in doctor queue is currently inside the cabin
  const activeCallingPatient = activeDocQueue[0] || activeLadyQueue[0];
  
  // Upcoming list (all remaining active patients)
  const upcomingPatients = [...activeDocQueue, ...activeLadyQueue]
    .filter(p => p.id !== activeCallingPatient?.id)
    .slice(0, 5); // Show next 5 patients safely

  return (
    <div className="lounge-tv-grid-clean" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px', width: '100%', minHeight: '65vh' }}>
      
      {/* 📣 LEFT COLUMN: CURRENTLY CALLING / ACTIVE LED TOKEN BOARD */}
      <div className="clinic-card" style={{ padding: '35px', border: '2px solid #2563eb', backgroundColor: '#ffffff', borderRadius: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        {activeCallingPatient ? (
          <>
            <span style={{ fontSize: '20px', fontWeight: '900', color: '#2563eb', textTransform: 'uppercase', letterSpacing: '2.5px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '25px' }}>
              <Bell size={24} style={{ animation: 'bounce 1s infinite' }} />
              <span>NOW SERVING / ابھی ڈاکٹر کیبن میں تشریف لائیں</span>
            </span>

            {/* Glowing Red LED Token Box */}
            <div style={{ backgroundColor: '#000000', color: '#ff3333', fontSize: '88px', fontWeight: '950', padding: '25px 70px', borderRadius: '16px', border: '5px solid #2d3748', fontFamily: "'Courier New', Courier, monospace", textShadow: '0 0 15px #ff0000, 0 0 35px #ff0000', letterSpacing: '2px', display: 'inline-block', lineHeight: '100%', marginBottom: '25px', boxShadow: 'none' }}>
              {activeCallingPatient.token}
            </div>

            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '42px', color: '#0f172a', margin: '0 0 8px 0', fontWeight: '900' }}>
                {activeCallingPatient.name}
              </h2>
              <span style={{ fontSize: '18px', color: '#475569', fontWeight: '700' }}>
                Token Number: {activeCallingPatient.token} • Registered Phone: {activeCallingPatient.phone}
              </span>
              <div style={{ color: '#047857', fontWeight: '850', fontSize: '20px', marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <span style={{ width: '12px', height: '12px', backgroundColor: '#10b981', borderRadius: '50%', display: 'inline-block', animation: 'pulse 1.5s infinite' }}></span>
                <span>Please proceed to Cabin (کیبن میں تشریف لائیں)</span>
              </div>
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', color: '#64748b' }}>
            <Tv size={64} style={{ marginBottom: '15px' }} />
            <h3 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a' }}>Lounge TV Calling Active</h3>
            <p style={{ fontSize: '14px', marginTop: '5px' }}>Waiting queue is currently empty.</p>
          </div>
        )}
      </div>

      {/* 📋 RIGHT COLUMN: UP NEXT QUEUE (CLEAN PATIENT LIST WITHOUT MEDICAL PRIVACY LEAKS) */}
      <div className="clinic-card" style={{ padding: '30px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', borderRadius: '24px' }}>
        <div className="card-header-bar" style={{ borderBottom: '2px solid #2563eb', paddingBottom: '12px', marginBottom: '20px' }}>
          <div className="card-header-title" style={{ fontSize: '22px', fontWeight: '900', color: '#0f172a' }}>
            <span>📋 UPCOMING PATIENTS QUEUE</span>
          </div>
        </div>

        <div className="queue-list-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {upcomingPatients.length === 0 ? (
            <div style={{ padding: '40px 0', textAlign: 'center', color: '#64748b' }}>
              <span style={{ fontSize: '14px', fontWeight: '700' }}>Lounge is clear. No patients waiting.</span>
            </div>
          ) : (
            upcomingPatients.map((pat) => (
              <div
                key={pat.id}
                className="queue-item-card"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px 20px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  borderRadius: '16px',
                  boxShadow: 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  {/* Circular Token badge matching theme */}
                  <div
                    className={pat.token.startsWith('F-') ? 'token-circle-badge badge-pink' : 'token-circle-badge badge-blue'}
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px',
                      fontWeight: '900',
                      border: '1.5px solid #2563eb'
                    }}
                  >
                    {pat.token}
                  </div>
                  <div>
                    <span style={{ fontSize: '17px', fontWeight: '800', color: '#0f172a', display: 'block' }}>{pat.name}</span>
                    <span style={{ fontSize: '12px', color: '#475569', fontWeight: '600' }}>Token Active • {pat.gender}</span>
                  </div>
                </div>

                <span style={{ fontSize: '12px', fontWeight: '900', color: '#2563eb', backgroundColor: '#e0f2fe', padding: '6px 14px', borderRadius: '20px', textTransform: 'uppercase' }}>
                  Waiting
                </span>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}
