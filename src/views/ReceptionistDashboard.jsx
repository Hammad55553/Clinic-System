import React from 'react';
import { UserPlus, Printer, Clipboard } from 'lucide-react';

export default function ReceptionistDashboard({
  name, setName,
  age, setAge,
  gender, setGender,
  phone, setPhone,
  emergencyContact, setEmergencyContact,
  weight, setWeight,
  bp, setBp,
  temperature, setTemperature,
  referredToLady, setReferredToLady,
  patients,
  handleRegisterPatient,
  setSelectedSlipPatient
}) {
  return (
    <div className="stage-grid">
      {/* Left Registration Side */}
      <div className="clinic-card">
        <div className="card-header-bar">
          <div className="card-header-title">
            <UserPlus size={22} color="var(--clr-emerald)" />
            <span>Patient Check-In & Initial Vitals</span>
          </div>
        </div>

        <div className="input-group">
          <label className="input-label">Patient Name *</label>
          <input
            type="text"
            className="text-input"
            placeholder="Enter Patient Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="input-row-2">
          <div className="input-group">
            <label className="input-label">Age *</label>
            <input
              type="number"
              className="text-input"
              placeholder="Enter Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="input-label">Gender</label>
            <div className="selector-row">
              <div
                className={`selector-option ${gender === 'Female' ? 'active-pink' : ''}`}
                onClick={() => { setGender('Female'); setReferredToLady(true); }}
              >
                Female
              </div>
              <div
                className={`selector-option ${gender === 'Male' ? 'active-blue' : ''}`}
                onClick={() => { setGender('Male'); setReferredToLady(false); }}
              >
                Male
              </div>
            </div>
          </div>
        </div>

        <div className="input-row-2">
          <div className="input-group">
            <label className="input-label">Phone Number *</label>
            <input
              type="text"
              className="text-input"
              placeholder="Enter Phone Number (e.g. 0300-1234567)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="input-label">Emergency Phone</label>
            <input
              type="text"
              className="text-input"
              placeholder="Enter Emergency Contact No"
              value={emergencyContact}
              onChange={(e) => setEmergencyContact(e.target.value)}
            />
          </div>
        </div>

        <h4 style={{ color: 'var(--clr-sky)', margin: '15px 0 10px', fontSize: '15px' }}>Initial Vitals Entry</h4>

        <div className="input-row-3">
          <div className="input-group">
            <label className="input-label">Weight (kg)</label>
            <input
              type="number"
              className="text-input"
              placeholder="Enter Weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="input-label">Blood Pressure</label>
            <input
              type="text"
              className="text-input"
              placeholder="Enter Blood Pressure (e.g. 120/80)"
              value={bp}
              onChange={(e) => setBp(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="input-label">Fever (°F)</label>
            <input
              type="number"
              step="0.1"
              className="text-input"
              placeholder="Enter Temperature"
              value={temperature}
              onChange={(e) => setTemperature(e.target.value)}
            />
          </div>
        </div>

        {/* Female Lady Assistant Referral Selector */}
        {gender === 'Female' && (
          <div className="referral-box">
            <span className="referral-label">Send to Specialized Lady Assistant (Stage 2)?</span>
            <button
              className={`toggle-switch-btn ${referredToLady ? 'switched-on' : ''}`}
              onClick={() => setReferredToLady(!referredToLady)}
            >
              {referredToLady ? 'YES REFER' : 'NO DIRECT'}
            </button>
          </div>
        )}

        <button className="btn-submit btn-receptionist" onClick={() => handleRegisterPatient(false)}>
          <span>Generate Token & Print Slip</span>
          <Printer size={18} />
        </button>
      </div>

      {/* Right Registration Log Column */}
      <div className="clinic-card">
        <div className="card-header-bar">
          <div className="card-header-title">
            <Clipboard size={22} color="var(--clr-sky)" />
            <span>Reception Entry Logs</span>
          </div>
        </div>

        <div className="queue-list-wrapper">
          {patients.map((pat) => (
            <div key={pat.id} className="queue-item-card">
              <div className="queue-item-left">
                <div className={`token-circle-badge ${pat.token.startsWith('F-') ? 'badge-pink' : 'badge-blue'}`}>
                  {pat.token}
                </div>
                <div className="patient-info-mini">
                  <span className="patient-name-title">{pat.name}</span>
                  <span className="patient-details-subtitle">
                    {pat.gender} • {pat.age}y • Weight: {pat.weight}kg • BP: {pat.bp}
                  </span>
                </div>
              </div>

              <div className="queue-item-right">
                <span className={`stage-pill ${pat.stage === 'Lady Assistant Queue' ? 'pill-lady-queue' :
                    pat.stage === 'Doctor Queue' ? 'pill-doc-queue' : 'pill-completed'
                  }`}>
                  {pat.stage === 'Lady Assistant Queue' ? 'Lady Assistant Queue' :
                    pat.stage === 'Doctor Queue' ? 'Doctor Queue' : 'Consultation Completed'}
                </span>
                <button className="slip-trigger-btn" onClick={() => setSelectedSlipPatient(pat)}>
                  <Printer size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
