import React, { useState } from 'react';
import { Users, Smile, CheckCircle, ChevronRight, ArrowLeft, Plus, Printer } from 'lucide-react';
import LetterheadHeader from '../components/LetterheadHeader';
import LetterheadFooter from '../components/LetterheadFooter';
import PatientMetadataGrid from '../components/PatientMetadataGrid';
import PrescriptionSheet from '../components/PrescriptionSheet';

export default function DoctorDashboard({
  patients,
  activeDocPatient,
  setActiveDocPatient,
  handleSelectDocPatient,
  setSelectedSlipPatient,
  docDiagnosis,
  setDocDiagnosis,
  docPrescription,
  setDocPrescription,
  docPresentingComplaints,
  setDocPresentingComplaints,
  docClinicalFeatures,
  setDocClinicalFeatures,
  docSuggestedTests,
  setDocSuggestedTests,
  docMedicines,
  setDocMedicines,
  docFollowUp,
  setDocFollowUp,
  docPrecautions,
  setDocPrecautions,
  medName,
  setMedName,
  medMorning,
  setMedMorning,
  medNoon,
  setMedNoon,
  medEvening,
  setMedEvening,
  medDays,
  setMedDays,
  medInstruction,
  setMedInstruction,
  handleAddMedicine,
  handleRemoveMedicine,
  handleCompleteConsultation
}) {
  const [isCustomDays, setIsCustomDays] = useState(false);
  const [isCustomInstruction, setIsCustomInstruction] = useState(false);

  return (
    <div className="doctor-cabin-view" style={{ width: '100%' }}>

      {/* SUB-PAGE A: QUEUE DASHBOARD GRID (When no patient is selected) */}
      {!activeDocPatient ? (
        <div className="doctor-queue-dashboard">
          <div className="card-header-bar-clean" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="card-header-title" style={{ fontSize: '22px', gap: '12px', borderLeft: '4px solid var(--clr-emerald)', paddingLeft: '12px' }}>
              <Users size={26} color="var(--clr-emerald)" />
              <span style={{ color: '#0f172a', fontWeight: '950' }}>Doctor OPD Consultation Queue</span>
            </div>
            <span style={{ backgroundColor: 'rgba(37,99,235,0.12)', color: 'var(--clr-emerald)', padding: '6px 14px', borderRadius: '20px', fontSize: '12.5px', fontWeight: '900', textTransform: 'uppercase' }}>
              {patients.filter(p => p.stage === 'Doctor Queue').length} Patients Waiting
            </span>
          </div>

          {/* Waiting Patients Grid */}
          <div className="lounge-waiting-dashboard-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px', marginTop: '20px' }}>
            {patients.filter(p => p.stage === 'Doctor Queue').length === 0 ? (
              <div className="clinic-card" style={{ gridColumn: '1 / -1', padding: '60px', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>
                <Smile size={64} color="var(--clr-emerald)" style={{ marginBottom: '15px' }} />
                <h3 style={{ color: '#0f172a', fontSize: '20px', margin: '0 0 6px', fontWeight: '900' }}>All Consultations Completed!</h3>
                <p style={{ color: '#475569', fontSize: '13px', fontWeight: '700' }}>No patients are currently waiting in the queue.</p>
              </div>
            ) : (
              patients.filter(p => p.stage === 'Doctor Queue').map((pat, idx) => (
                <div
                  key={pat.id}
                  className="clinic-card"
                  style={{
                    padding: '20px',
                    border: idx === 0 ? '2px solid var(--clr-emerald)' : '1px solid var(--border-card)',
                    boxShadow: idx === 0 ? '0 0 20px rgba(16,185,129,0.2)' : 'none',
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'transform 0.2s'
                  }}
                  onClick={() => handleSelectDocPatient(pat)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                      <div className={`token-circle-badge ${pat.token.startsWith('F-') ? 'badge-pink' : 'badge-blue'}`} style={{ width: '48px', height: '48px', fontSize: '14px', fontWeight: '900' }}>
                        {pat.token}
                      </div>
                      <div>
                        <h4 style={{ color: '#0f172a', fontSize: '17px', margin: '0 0 4px', fontWeight: 'bold' }}>{pat.name}</h4>
                        <span style={{ color: '#475569', fontSize: '12px', fontWeight: '600' }}>{pat.gender} • {pat.age} Years • {pat.phone}</span>
                      </div>
                    </div>
                    {idx === 0 && (
                      <span style={{ backgroundColor: 'var(--clr-emerald)', color: '#ffffff', fontSize: '10px', fontWeight: '900', padding: '4px 8px', borderRadius: '4px' }}>
                        NEXT IN LINE
                      </span>
                    )}
                  </div>

                  {/* Vitals Telemetry box preview */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', backgroundColor: '#f1f5f9', padding: '10px', borderRadius: '8px', margin: '15px 0 10px' }}>
                    <div style={{ textAlign: 'center' }}>
                      <span style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#0f172a' }}>{pat.weight}kg</span>
                      <span style={{ fontSize: '8px', color: '#475569', fontWeight: '700' }}>WEIGHT</span>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <span style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#0f172a' }}>{pat.bp}</span>
                      <span style={{ fontSize: '8px', color: '#475569', fontWeight: '700' }}>BP</span>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <span style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#0f172a' }}>{pat.temperature}°F</span>
                      <span style={{ fontSize: '8px', color: '#475569', fontWeight: '700' }}>TEMP</span>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <span style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#0f172a' }}>{pat.heartbeat} bpm</span>
                      <span style={{ fontSize: '8px', color: '#475569', fontWeight: '700' }}>PULSE</span>
                    </div>
                  </div>

                  {pat.ladyAssistantVitals && (
                    <div style={{ fontSize: '11px', color: 'var(--clr-pink)', fontWeight: 'bold', marginBottom: '10px' }}>
                      👩‍⚕️ Lady Assistant Checked • Snaps Attached!
                    </div>
                  )}

                  <button className="btn-submit btn-receptionist" style={{ width: '100%', padding: '10px', fontSize: '13px', marginTop: '5px', color: '#ffffff' }}>
                    <span style={{ color: '#ffffff' }}>Start Consultation</span>
                    <ChevronRight size={16} color="#ffffff" />
                  </button>
                </div>
              ))
            )}
          </div>
            {/* Treated Patients History Logs */}
          <div style={{ marginTop: '35px', border: 'none', backgroundColor: 'transparent', padding: 0 }}>
            <div className="card-header-bar-clean" style={{ marginBottom: '15px' }}>
              <div className="card-header-title" style={{ fontSize: '18px', borderLeft: '4px solid var(--clr-pink)', paddingLeft: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={20} color="var(--clr-pink)" />
                <span style={{ color: '#0f172a', fontWeight: '900' }}>Today's Completed Prescriptions History ({patients.filter(p => p.stage === 'Completed').length})</span>
              </div>
            </div>

            <div className="queue-list-wrapper" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
              {patients.filter(p => p.stage === 'Completed').length === 0 ? (
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '700' }}>No prescriptions have been completed today yet.</span>
              ) : (
                patients.filter(p => p.stage === 'Completed').map((pat) => (
                  <div
                    key={pat.id}
                    className="queue-item-card"
                    style={{ padding: '12px', cursor: 'pointer' }}
                    onClick={() => setSelectedSlipPatient(pat)}
                  >
                    <div className="queue-item-left" style={{ gap: '10px' }}>
                      <div className="token-circle-badge badge-gray" style={{ width: '36px', height: '36px', fontSize: '11px' }}>{pat.token}</div>
                      <div>
                        <span className="patient-name-title" style={{ fontSize: '14px' }}>{pat.name}</span>
                        <span className="patient-details-subtitle" style={{ fontSize: '11px' }}>Diagnosis: <strong>{pat.diagnosis}</strong></span>
                      </div>
                    </div>
                    <span style={{ fontSize: '11px', color: 'var(--clr-emerald)', fontWeight: 'bold' }}>
                      <Printer size={14} />
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      ) : (

        /* SUB-PAGE B: EXPRESS DEDICATED CONSULTATION DESK (FULL SCREEN 2-COLUMN SPLIT PREVIEW) */
        <div className="doctor-express-consultation-desk">

          {/* Left Side: Telemetries & Easy Quick Forms */}
          <div className="clinic-card" style={{ padding: '24px' }}>

            {/* Top back button & metadata */}
            <div className="express-desk-header">
              <button
                className="btn-back-to-queue"
                onClick={() => setActiveDocPatient(null)}
              >
                <ArrowLeft size={16} />
                <span>Back to Patients Queue</span>
              </button>
              <span className="token-badge-express">{activeDocPatient.token}</span>
            </div>

            <div className="active-patient-header-bar-express">
              <div className="patient-meta-item">
                <span className="meta-label">Patient:</span>
                <span className="meta-value">{activeDocPatient.name} ({activeDocPatient.gender}, {activeDocPatient.age}y)</span>
              </div>
              <div className="patient-meta-item">
                <span className="meta-label">Phone:</span>
                <span className="meta-value">{activeDocPatient.phone}</span>
              </div>
            </div>

            {/* Vitals Mini Telemetries */}
            <div className="doctor-vitals-desk-grid-express">
              <div className="mini-vital-card-desk-express weight-card">
                <span className="mini-vital-val-lbl">{activeDocPatient.weight} kg</span>
                <span className="mini-vital-lbl-tag">WEIGHT</span>
              </div>
              <div className="mini-vital-card-desk-express bp-card">
                <span className="mini-vital-val-lbl">{activeDocPatient.bp}</span>
                <span className="mini-vital-lbl-tag">BP</span>
              </div>
              <div className="mini-vital-card-desk-express temp-card">
                <span className="mini-vital-val-lbl">{activeDocPatient.temperature}°F</span>
                <span className="mini-vital-lbl-tag">TEMP</span>
              </div>
              <div className="mini-vital-card-desk-express pulse-card">
                <span className="mini-vital-val-lbl">{activeDocPatient.heartbeat} bpm</span>
                <span className="mini-vital-lbl-tag">PULSE</span>
              </div>
            </div>

            {/* Lady Assistant scope reports inline banner */}
            {activeDocPatient.ladyAssistantVitals && (
              <div className="lady-diagnostics-report-box-express">
                <span className="lady-report-badge">👩‍⚕️ Lady Assistant Scope Notes:</span>
                <p className="lady-report-text">
                  {activeDocPatient.ladyAssistantVitals.endoscopyNotes}
                </p>
              </div>
            )}

            {/* ⚡ EXPRESS CLINICAL TOOLKIT (FAST-CLICK PRESETS) */}
            <div className="express-toolkit-card">
              <span className="express-toolkit-title">
                ⚡ EXPRESS CLINICAL TOOLKIT (Fast-Click Presets)
              </span>

              {/* Presenting Complaints Presets */}
              <div className="preset-group">
                <span className="preset-group-title">Quick Complaints:</span>
                <div className="preset-pills-row">
                  {['Joint Pain', 'Upper Abd Dyscomfort', 'Acidity', 'Heartburn', 'Nausea', 'Vomiting'].map((complaint) => (
                    <button
                      type="button"
                      key={complaint}
                      className="preset-pill-btn complaint-pill"
                      onClick={() => {
                        const newComplaints = docPresentingComplaints
                          ? `${docPresentingComplaints}, ${complaint}`
                          : complaint;
                        setDocPresentingComplaints(newComplaints);
                      }}
                    >
                      + {complaint}
                    </button>
                  ))}
                </div>
              </div>

              {/* Diagnosis Presets */}
              <div className="preset-group">
                <span className="preset-group-title">Quick Diagnoses:</span>
                <div className="preset-pills-row">
                  {['T2DM', 'Hypertension', 'APD (Acidity)', 'GERD', 'Gastroesophageal Reflux Disease (GERD)', 'Acute Gastritis', 'Colitis'].map((diag) => (
                    <button
                      type="button"
                      key={diag}
                      className="preset-pill-btn diagnosis-pill"
                      onClick={() => setDocDiagnosis(diag)}
                    >
                      {diag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Standard Common Medicines Packs (Single Click Complete Prescriptions!) */}
              <div className="preset-group">
                <span className="preset-group-title">⚡ Quick Medicines Packs (Click to Add):</span>
                <div className="preset-packs-row">
                  <button
                    type="button"
                    className="preset-pack-btn apd-pack"
                    onClick={() => {
                      const apdPack = [
                        { id: 'med_apd1', name: 'Starcox 120mg Tab', morning: '1', noon: '0', evening: '0', days: 'Continue', instruction: 'ناشتے کے بعد' },
                        { id: 'med_apd2', name: 'Dolgina Cap 60mg', morning: '1', noon: '0', evening: '0', days: 'Continue', instruction: 'ناشتے سے آدھا گھنٹہ پہلے' },
                        { id: 'med_apd3', name: 'Avsar Plus 10/160/12.5mg Tab', morning: '1', noon: '0', evening: '0', days: 'Continue', instruction: 'ناشتے کے بعد' }
                      ];
                      setDocMedicines(prev => [...prev, ...apdPack]);
                      setDocDiagnosis('APD / Hypertension');
                      setDocPresentingComplaints('Upper Abd Dyscomfort, Acidity');
                    }}
                  >
                    🟢 Gastric & BP Pack
                  </button>

                  <button
                    type="button"
                    className="preset-pack-btn joint-pack"
                    onClick={() => {
                      const jointPack = [
                        { id: 'med_jp1', name: 'Starcox 120mg Tab', morning: '1', noon: '0', evening: '0', days: '10 Days', instruction: 'ناشتے کے بعد' },
                        { id: 'med_jp2', name: 'Debivit Tab', morning: '1', noon: '0', evening: '1', days: 'Continue', instruction: 'کھانے کے بعد' },
                        { id: 'med_jp3', name: 'Salazodine E C 500mg Tab', morning: '2', noon: '0', evening: '2', days: 'Continue', instruction: 'کھانے کے بعد' }
                      ];
                      setDocMedicines(prev => [...prev, ...jointPack]);
                      setDocDiagnosis('RA Sero +ive / Joint Pain');
                      setDocPresentingComplaints('Medium & Small Joint Pain\nUpper Abd Dyscomfort');
                      setDocClinicalFeatures('patient at home\nESR 70 CRP 16 RA positive');
                      setDocSuggestedTests('BSR\nRA Factor\nUric Acid');
                    }}
                  >
                    🟣 Joint Pain Pack (Mrs Skina)
                  </button>

                  <button
                    type="button"
                    className="preset-pack-btn apd-pack"
                    style={{ backgroundColor: 'var(--clr-sky)', borderColor: 'var(--clr-sky)', color: '#000' }}
                    onClick={() => {
                      const gerdPack = [
                        { id: 'med_gerd1', name: 'Risek 40mg Cap (Omeprazole)', morning: '1', noon: '0', evening: '1', days: '14 Days', instruction: 'ناشتے سے آدھا گھنٹہ پہلے' },
                        { id: 'med_gerd2', name: 'Ganaton 50mg Tab (Itopride)', morning: '1', noon: '1', evening: '1', days: 'Continue', instruction: 'کھانے سے آدھا گھنٹہ پہلے' },
                        { id: 'med_gerd3', name: 'Gaviscon Double Action Syp', morning: '2', noon: '0', evening: '2', days: '10 Days', instruction: 'کھانے کے بعد' },
                        { id: 'med_gerd4', name: 'Starcox 120mg Tab (Etoricoxib)', morning: '1', noon: '0', evening: '0', days: 'Continue', instruction: 'ناشتے کے بعد' }
                      ];
                      setDocMedicines(prev => [...prev, ...gerdPack]);
                      setDocDiagnosis('Gastroesophageal Reflux Disease (GERD)');
                      setDocPresentingComplaints('Heartburn, Acid regurgitation, Epigastric pain, Bloating');
                      setDocClinicalFeatures('Mild epigastric tenderness, H. Pylori Stool Antigen positive');
                      setDocSuggestedTests('CBC, H. Pylori Stool Antigen, Upper GI Endoscopy');
                    }}
                  >
                    🔵 GERD & Gastritis Pack
                  </button>
                </div>
              </div>

            </div>

            {/* Standard Form Inputs */}
            <div className="input-group" style={{ marginBottom: '10px' }}>
              <label className="input-label">Presenting Complaints</label>
              <input
                type="text"
                className="text-input"
                placeholder="Complaints"
                value={docPresentingComplaints}
                onChange={(e) => setDocPresentingComplaints(e.target.value)}
              />
            </div>

            <div className="input-group" style={{ marginBottom: '10px' }}>
              <label className="input-label">Clinical Features</label>
              <input
                type="text"
                className="text-input"
                placeholder="patient at home, PCR resent, etc."
                value={docClinicalFeatures}
                onChange={(e) => setDocClinicalFeatures(e.target.value)}
              />
            </div>

            <div className="input-group" style={{ marginBottom: '10px' }}>
              <label className="input-label">Suggested Tests / Labs</label>
              <input
                type="text"
                className="text-input"
                placeholder="BSR, RA Factor, Uric Acid, etc."
                value={docSuggestedTests}
                onChange={(e) => setDocSuggestedTests(e.target.value)}
              />
            </div>

            <div className="input-group" style={{ marginBottom: '10px' }}>
              <label className="input-label">Diagnosis *</label>
              <input
                type="text"
                className="text-input"
                placeholder="Diagnosis details"
                value={docDiagnosis}
                onChange={(e) => setDocDiagnosis(e.target.value)}
              />
            </div>

            {/* Dynamic Medicine builder manual add */}
            <div style={{ border: '1px solid var(--border-card)', padding: '12px', borderRadius: '8px', margin: '12px 0', backgroundColor: '#090f1d' }}>
              <span className="input-label" style={{ color: 'var(--clr-sky)', display: 'block', marginBottom: '6px', fontWeight: 'bold', fontSize: '11px' }}>
                💊 Add Custom Medicine manually
              </span>
              <input
                type="text"
                className="text-input"
                placeholder="Medicine Name (e.g. Debivit Tab)"
                style={{ width: '100%', marginBottom: '8px' }}
                value={medName}
                onChange={(e) => setMedName(e.target.value)}
              />

              <div className="input-row-3" style={{ margin: '4px 0' }}>
                <input type="text" className="text-input" placeholder="M" style={{ textAlign: 'center', padding: '6px' }} value={medMorning} onChange={(e) => setMedMorning(e.target.value)} />
                <input type="text" className="text-input" placeholder="N" style={{ textAlign: 'center', padding: '6px' }} value={medNoon} onChange={(e) => setMedNoon(e.target.value)} />
                <input type="text" className="text-input" placeholder="E" style={{ textAlign: 'center', padding: '6px' }} value={medEvening} onChange={(e) => setMedEvening(e.target.value)} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '10px', marginTop: '10px' }}>
                
                {/* DAYS / PERIOD DROP DOWN WITH CUSTOM TOGGLE */}
                <div className="input-group" style={{ marginBottom: 0 }}>
                  <span className="input-label" style={{ fontSize: '10px', display: 'block', marginBottom: '4px' }}>Days / Period</span>
                  {!isCustomDays ? (
                    <select
                      className="text-input"
                      style={{ padding: '6px', width: '100%', fontSize: '12px', height: '34px', backgroundColor: '#ffffff', color: '#0f172a', border: '1px solid #cbd5e1' }}
                      value={medDays}
                      onChange={(e) => {
                        if (e.target.value === 'custom') {
                          setIsCustomDays(true);
                          setMedDays('');
                        } else {
                          setMedDays(e.target.value);
                        }
                      }}
                    >
                      <option value="Continue">Continue (مستقل)</option>
                      <option value="5 Days">5 Days</option>
                      <option value="7 Days">7 Days</option>
                      <option value="10 Days">10 Days</option>
                      <option value="14 Days">14 Days</option>
                      <option value="20 Days">20 Days</option>
                      <option value="SOS">SOS (ضرورت پر)</option>
                      <option value="custom">✍️ Custom / Other (لکھیں)</option>
                    </select>
                  ) : (
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <input
                        type="text"
                        className="text-input"
                        placeholder="Type days..."
                        style={{ padding: '6px', flex: 1, fontSize: '12px', height: '34px', backgroundColor: '#ffffff', color: '#0f172a', border: '1px solid #cbd5e1' }}
                        value={medDays}
                        onChange={(e) => setMedDays(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setIsCustomDays(false);
                          setMedDays('Continue');
                        }}
                        style={{
                          padding: '0 8px',
                          fontSize: '10px',
                          fontWeight: '900',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          backgroundColor: '#f1f5f9',
                          color: '#475569',
                          cursor: 'pointer'
                        }}
                      >
                        ❌
                      </button>
                    </div>
                  )}
                </div>

                {/* INSTRUCTIONS DROP DOWN WITH CUSTOM TOGGLE */}
                <div className="input-group" style={{ marginBottom: 0 }}>
                  <span className="input-label" style={{ fontSize: '10px', display: 'block', marginBottom: '4px' }}>Instructions</span>
                  {!isCustomInstruction ? (
                    <select
                      className="text-input"
                      style={{ padding: '6px', width: '100%', fontSize: '12px', height: '34px', backgroundColor: '#ffffff', color: '#0f172a', border: '1px solid #cbd5e1' }}
                      value={medInstruction}
                      onChange={(e) => {
                        if (e.target.value === 'custom') {
                          setIsCustomInstruction(true);
                          setMedInstruction('');
                        } else {
                          setMedInstruction(e.target.value);
                        }
                      }}
                    >
                      <option value="کھانے کے بعد">کھانے کے بعد</option>
                      <option value="کھانے سے پہلے">کھانے سے پہلے</option>
                      <option value="ناشتے کے بعد">ناشتے کے بعد</option>
                      <option value="ناشتے سے پہلے">ناشتے سے پہلے</option>
                      <option value="رات کو سوتے وقت">رات کو سوتے وقت</option>
                      <option value="custom">✍️ Custom / Other (لکھیں)</option>
                    </select>
                  ) : (
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <input
                        type="text"
                        className="text-input"
                        placeholder="Type instruction..."
                        style={{ padding: '6px', flex: 1, fontSize: '12px', height: '34px', backgroundColor: '#ffffff', color: '#0f172a', border: '1px solid #cbd5e1' }}
                        value={medInstruction}
                        onChange={(e) => setMedInstruction(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setIsCustomInstruction(false);
                          setMedInstruction('کھانے کے بعد');
                        }}
                        style={{
                          padding: '0 8px',
                          fontSize: '10px',
                          fontWeight: '900',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          backgroundColor: '#f1f5f9',
                          color: '#475569',
                          cursor: 'pointer'
                        }}
                      >
                        ❌
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                className="btn-submit"
                style={{ width: '100%', padding: '10px', marginTop: '8px', backgroundColor: '#2563eb', color: '#ffffff', fontSize: '13px', fontWeight: '800', border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                onClick={handleAddMedicine}
              >
                <Plus size={14} color="#ffffff" />
                <span style={{ color: '#ffffff' }}>Add Medicine</span>
              </button>
            </div>

            {/* Dynamic Added Medicines list with dynamic inline Editing & Remove triggers */}
            {docMedicines.length > 0 && (
              <div style={{ marginTop: '15px', marginBottom: '15px', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '12px', backgroundColor: 'rgba(255,255,255,0.01)' }}>
                <span className="input-label" style={{ color: 'var(--clr-emerald)', display: 'block', marginBottom: '8px', fontWeight: 'bold', fontSize: '11px' }}>
                  📋 Prescribed Medicines ({docMedicines.length}) - Edit directly or Click Remove
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {docMedicines.map((m) => (
                    <div key={m.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px', backgroundColor: 'var(--bg-input)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-card)' }}>
                      
                      {/* Editable Medicine Name */}
                      <input
                        type="text"
                        className="text-input"
                        style={{ width: '100%', padding: '6px', fontSize: '13px', fontWeight: 'bold', backgroundColor: 'rgba(255,255,255,0.03)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }}
                        value={m.name}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDocMedicines(prev => prev.map(item => item.id === m.id ? { ...item, name: val } : item));
                        }}
                        placeholder="Medicine Name"
                      />

                      {/* Editable Vitals / Dose counters (M - N - E) */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                        <div>
                          <span style={{ fontSize: '8px', color: 'var(--text-secondary)', display: 'block', marginBottom: '2px', fontWeight: 'bold' }}>M (صبح)</span>
                          <input
                            type="text"
                            className="text-input"
                            style={{ width: '100%', padding: '4px', textAlign: 'center', fontSize: '12px', backgroundColor: 'rgba(255,255,255,0.03)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }}
                            value={m.morning}
                            onChange={(e) => {
                              const val = e.target.value;
                              setDocMedicines(prev => prev.map(item => item.id === m.id ? { ...item, morning: val } : item));
                            }}
                          />
                        </div>
                        <div>
                          <span style={{ fontSize: '8px', color: 'var(--text-secondary)', display: 'block', marginBottom: '2px', fontWeight: 'bold' }}>N (دوپہر)</span>
                          <input
                            type="text"
                            className="text-input"
                            style={{ width: '100%', padding: '4px', textAlign: 'center', fontSize: '12px', backgroundColor: 'rgba(255,255,255,0.03)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }}
                            value={m.noon}
                            onChange={(e) => {
                              const val = e.target.value;
                              setDocMedicines(prev => prev.map(item => item.id === m.id ? { ...item, noon: val } : item));
                            }}
                          />
                        </div>
                        <div>
                          <span style={{ fontSize: '8px', color: 'var(--text-secondary)', display: 'block', marginBottom: '2px', fontWeight: 'bold' }}>E (شام)</span>
                          <input
                            type="text"
                            className="text-input"
                            style={{ width: '100%', padding: '4px', textAlign: 'center', fontSize: '12px', backgroundColor: 'rgba(255,255,255,0.03)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }}
                            value={m.evening}
                            onChange={(e) => {
                              const val = e.target.value;
                              setDocMedicines(prev => prev.map(item => item.id === m.id ? { ...item, evening: val } : item));
                            }}
                          />
                        </div>
                      </div>

                      {/* Editable Days Period & Instruction presets */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '8px' }}>
                        <div>
                          <span style={{ fontSize: '8px', color: 'var(--text-secondary)', display: 'block', marginBottom: '2px', fontWeight: 'bold' }}>Days / Period</span>
                          <input
                            type="text"
                            className="text-input"
                            style={{ width: '100%', padding: '5px', fontSize: '12px', backgroundColor: 'rgba(255,255,255,0.03)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }}
                            value={m.days}
                            onChange={(e) => {
                              const val = e.target.value;
                              setDocMedicines(prev => prev.map(item => item.id === m.id ? { ...item, days: val } : item));
                            }}
                          />
                        </div>
                        <div>
                          <span style={{ fontSize: '8px', color: 'var(--text-secondary)', display: 'block', marginBottom: '2px', fontWeight: 'bold' }}>Instruction</span>
                          <input
                            type="text"
                            className="text-input"
                            style={{ width: '100%', padding: '5px', fontSize: '12px', backgroundColor: 'rgba(255,255,255,0.03)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', textAlign: 'right', direction: 'rtl' }}
                            value={m.instruction}
                            onChange={(e) => {
                              const val = e.target.value;
                              const titleCased = val.replace(/\b([a-zA-Z])/g, (c) => c.toUpperCase());
                              setDocMedicines(prev => prev.map(item => item.id === m.id ? { ...item, instruction: titleCased } : item));
                            }}
                            list="instruction-presets"
                          />
                        </div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2px' }}>
                        <button
                          type="button"
                          onClick={() => handleRemoveMedicine(m.id)}
                          style={{ background: 'rgba(239, 68, 68, 0.15)', color: 'var(--clr-red)', border: 'none', borderRadius: '4px', padding: '4px 10px', cursor: 'pointer', fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px', transition: 'all 0.15s' }}
                        >
                          Remove ✕
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="input-row-2">
              <div className="input-group">
                <label className="input-label">Follow Up Weeks</label>
                <input type="number" className="text-input" value={docFollowUp} onChange={(e) => setDocFollowUp(e.target.value)} />
              </div>
              <div className="input-group">
                <label className="input-label">Urdu diet precautions</label>
                <input type="text" className="text-input" value={docPrecautions} onChange={(e) => setDocPrecautions(e.target.value)} />
              </div>
            </div>

            <button className="btn-submit btn-receptionist" style={{ width: '100%', marginTop: '12px' }} onClick={handleCompleteConsultation}>
              <span>Save, Print & Complete checkout</span>
              <CheckCircle size={16} />
            </button>
          </div>

          {/* Right Side: REAL-TIME INTERACTIVE PRESCRIPTION LETTERHEAD PREVIEW (Optimized for instantaneous check) */}
          <div className="prescription-live-preview-panel" style={{ position: 'sticky', top: '10px' }}>

            {/* Print Trigger Button at the top */}
            <div style={{ display: 'flex', gap: '10px', padding: '10px 0', justifyContent: 'center' }}>
              <button
                type="button"
                className="btn-submit btn-receptionist"
                style={{ width: '100%', padding: '14px', fontSize: '15px' }}
                onClick={() => {
                  // Triggers the window print dialog of the currently designed sheet immediately!
                  const mockPatient = {
                    ...activeDocPatient,
                    stage: 'Completed',
                    diagnosis: docDiagnosis || 'APD',
                    presentingComplaints: docPresentingComplaints,
                    clinicalFeatures: docClinicalFeatures,
                    suggestedTests: docSuggestedTests,
                    medicines: docMedicines,
                    followUpWeek: docFollowUp,
                    precautions: docPrecautions,
                    timeIn: activeDocPatient.timeIn
                  };
                  setSelectedSlipPatient(mockPatient);
                  setTimeout(() => {
                    window.print();
                  }, 300);
                }}
              >
                <Printer size={18} />
                <span>Print Prescription Slip</span>
              </button>
            </div>

            {/* Letterhead Paper Sheet */}
            <div className="medical-prescription-sheet" style={{ padding: '24px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)', border: '1px solid #cbd5e1' }}>

              {/* Header */}
              <LetterheadHeader />

              {/* Patient Meta */}
              <PatientMetadataGrid patient={activeDocPatient} isCompleted={false} />

              {/* Prescription clinical block */}
              <PrescriptionSheet
                presentingComplaints={docPresentingComplaints}
                clinicalFeatures={docClinicalFeatures}
                suggestedTests={docSuggestedTests}
                diagnosis={docDiagnosis}
                medicines={docMedicines}
                isModal={false}
              />

              {/* Precautions Footer */}
              <div className="prescription-precautions-footer" style={{ marginTop: '12px' }}>
                <div className="precautions-header" style={{ padding: '4px 10px', fontSize: '10px' }}>FOLLOW UP INSTRUCTION - پرہیز:</div>
                <div className="precautions-urdu-box" style={{ padding: '8px', fontSize: '12px', lineHeight: '150%' }}>
                  {docPrecautions}
                </div>
              </div>

              {/* Recheck & followups */}
              <div className="prescription-legal-footer" style={{ fontSize: '11px', marginTop: '12px' }}>
                <span className="not-valid-court" style={{ fontSize: '11px' }}>Not valid for court.</span>
                <span className="followup-weeks-bar" style={{ fontSize: '12.5px', fontFamily: 'Noto Nastaliq Urdu, Jameel Noori Nastaleeq, sans-serif' }}>
                  <strong>{docFollowUp}</strong> ہفتے کے بعد دوبارہ چیک کروائیں۔
                </span>
              </div>

              <LetterheadFooter />

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
