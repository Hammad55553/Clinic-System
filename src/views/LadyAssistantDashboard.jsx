import React from 'react';
import { Smile, CheckCircle, ChevronRight, Activity, Heart } from 'lucide-react';

export default function LadyAssistantDashboard({
  showLadyDirectForm, setShowLadyDirectForm,
  name, setName,
  age, setAge,
  phone, setPhone,
  weight, setWeight,
  bp, setBp,
  temperature, setTemperature,
  patients,
  activeLadyPatient, setActiveLadyPatient,
  handleSelectLadyPatient,
  handleLadyDirectRegister,
  ladyHeartbeat, setLadyHeartbeat,
  ladyEndoscopyNotes, setLadyEndoscopyNotes,
  ladyColonoscopyNotes, setLadyColonoscopyNotes,
  ladyAttachments, setLadyAttachments,
  toggleLadyAttachment,
  handleForwardToDoctor,
  MEDICAL_PRESETS = []
}) {
  return (
    <div className="stage-grid">
      {/* Female Patients Queue */}
      <div className="clinic-card">
        <div className="card-header-bar">
          <div className="card-header-title">
            <Smile size={22} color="var(--clr-pink)" />
            <span>Lady Assistant Queue (Females)</span>
          </div>
          <button
            className="toggle-switch-btn switched-on"
            style={{ backgroundColor: 'var(--clr-pink)', color: '#fff' }}
            onClick={() => {
              setShowLadyDirectForm(!showLadyDirectForm);
              setActiveLadyPatient(null);
            }}
          >
            {showLadyDirectForm ? 'Show Waiting Queue' : '+ Direct Registration'}
          </button>
        </div>

        {showLadyDirectForm ? (
          // Direct Entry form
          <div className="clinic-card" style={{ border: '1px solid var(--clr-pink)', padding: '16px' }}>
            <h4 style={{ color: 'var(--clr-pink)', margin: '0 0 15px', fontSize: '15px' }}>Direct Female Entry</h4>
            <div className="input-group">
              <label className="input-label">Patient Name *</label>
              <input
                type="text"
                className="text-input"
                placeholder="Female Patient Name"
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
                  placeholder="Age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label className="input-label">Emergency Phone *</label>
                <input
                  type="text"
                  className="text-input"
                  placeholder="Enter Emergency Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <h5 style={{ color: 'var(--clr-sky)', margin: '12px 0 8px' }}>Checked Vitals</h5>
            <div className="input-row-3">
              <div className="input-group">
                <label className="input-label">Weight</label>
                <input type="number" className="text-input" placeholder="kg" value={weight} onChange={(e) => setWeight(e.target.value)} />
              </div>
              <div className="input-group">
                <label className="input-label">BP</label>
                <input type="text" className="text-input" placeholder="BP" value={bp} onChange={(e) => setBp(e.target.value)} />
              </div>
              <div className="input-group">
                <label className="input-label">Temp</label>
                <input type="number" className="text-input" placeholder="Temp" value={temperature} onChange={(e) => setTemperature(e.target.value)} />
              </div>
            </div>

            <button className="btn-submit btn-lady" style={{ marginTop: '10px' }} onClick={handleLadyDirectRegister}>
              <span>Check-In & Open Vitals Desk</span>
            </button>
          </div>
        ) : (
          // Queued patients
          <div className="queue-list-wrapper">
            {patients.filter(p => p.stage === 'Lady Assistant Queue').length === 0 ? (
              <div className="empty-queue-prompt">
                <CheckCircle size={40} color="var(--clr-emerald)" />
                <span className="empty-prompt-title">All female patients have been checked!</span>
              </div>
            ) : (
              patients.filter(p => p.stage === 'Lady Assistant Queue').map((pat) => (
                <div
                  key={pat.id}
                  className={`queue-item-card ${activeLadyPatient?.id === pat.id ? 'selected-pink' : ''}`}
                  onClick={() => handleSelectLadyPatient(pat)}
                >
                  <div className="queue-item-left">
                    <div className="token-circle-badge badge-pink">{pat.token}</div>
                    <div className="patient-info-mini">
                      <span className="patient-name-title">{pat.name}</span>
                      <span className="patient-details-subtitle">
                        {pat.age} Years • BP: {pat.bp} • Temp: {pat.temperature}°F
                      </span>
                    </div>
                  </div>
                  <ChevronRight size={18} color="var(--text-secondary)" />
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Specialized Vitals & Scope reports */}
      <div className="clinic-card">
        <div className="card-header-bar">
          <div className="card-header-title">
            <Activity size={22} color="var(--clr-pink)" />
            <span>Specialist Vitals & Endoscopy/Colonoscopy</span>
          </div>
        </div>

        {activeLadyPatient ? (
          <div>
            <div className="active-patient-header-bar">
              <span className="active-patient-meta">Patient: <span>{activeLadyPatient.name}</span></span>
              <span className="active-patient-meta">Token: <span style={{ color: 'var(--clr-pink)' }}>{activeLadyPatient.token}</span></span>
            </div>

            {/* Heartbeat rate slider */}
            <div className="input-group">
              <label className="input-label">Recorded Heartbeat: <strong style={{ color: 'var(--clr-pink)', fontSize: '15px' }}>{ladyHeartbeat} BPM</strong></label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <input
                  type="range"
                  min="50"
                  max="150"
                  className="text-input"
                  style={{ flex: 1, padding: 0 }}
                  value={ladyHeartbeat}
                  onChange={(e) => setLadyHeartbeat(e.target.value)}
                />
                <div className="pulse-indicator-badge">
                  <Heart size={20} color="var(--clr-pink)" fill="var(--clr-pink)" />
                </div>
              </div>
            </div>

            {/* Endoscopy multi-line observation */}
            <div className="input-group">
              <label className="input-label">Endoscopy Observation Findings</label>
              <textarea
                className="text-input text-area"
                placeholder="Write stomach scope results..."
                value={ladyEndoscopyNotes}
                onChange={(e) => setLadyEndoscopyNotes(e.target.value)}
              />
            </div>

            {/* Colonoscopy multi-line observation */}
            <div className="input-group">
              <label className="input-label">Colonoscopy Observation Findings</label>
              <textarea
                className="text-input text-area"
                placeholder="Write bowel colon scope results..."
                value={ladyColonoscopyNotes}
                onChange={(e) => setLadyColonoscopyNotes(e.target.value)}
              />
            </div>

            {/* Clinical Test Snapshot selector */}
            <label className="input-label">Attach Scans & Endoscopy Snaps (Optional)</label>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', margin: '4px 0 10px' }}>
              Select actual scopes images to show to doctor:
            </span>

            <div className="prescents-snaps-grid">
              {MEDICAL_PRESETS.map((preset) => {
                const isSelected = ladyAttachments.some(a => a.id === preset.id);
                return (
                  <div
                    key={preset.id}
                    className={`snap-card-tile ${isSelected ? 'selected-pink' : ''}`}
                    onClick={() => toggleLadyAttachment(preset)}
                  >
                    <img src={preset.url} className="tile-thumbnail-img" alt="scan preview" />
                    <div className="tile-info-block">
                      <span className="tile-name-lbl">{preset.name}</span>
                      <span className="tile-type-lbl">{preset.type}</span>
                    </div>
                    {isSelected && (
                      <div className="tile-selected-tick">
                        <CheckCircle size={14} color="var(--clr-emerald)" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button className="btn-submit btn-lady" onClick={handleForwardToDoctor}>
              <span>Compile Vitals & Send to Doctor Queue</span>
              <ChevronRight size={18} />
            </button>

          </div>
        ) : (
          <div className="empty-queue-prompt">
            <Smile size={50} color="var(--text-muted)" />
            <span className="empty-prompt-title">Please select a female patient from the queue to add vitals and scope reports.</span>
          </div>
        )}
      </div>

    </div>
  );
}
