import React, { useState, useEffect } from 'react';
import {
  Heart,
  UserPlus,
  Users,
  Printer,
  Activity,
  Image as ImageIcon,
  Clipboard,
  ChevronRight,
  Plus,
  X,
  CheckCircle,
  Stethoscope,
  Smile,
  AlertTriangle,
  FolderOpen,
  Tv,
  ArrowLeft
} from 'lucide-react';
import './App.css';
import tethoscopeImg from './assets/tethoscope.png';

// Dashboards and Components
import ReceptionistDashboard from './views/ReceptionistDashboard';
import LadyAssistantDashboard from './views/LadyAssistantDashboard';
import DoctorDashboard from './views/DoctorDashboard';
import LoungeTVDashboard from './views/LoungeTVDashboard';
import PrintableSlipModal from './views/PrintableSlipModal';
import POSLockScreen from './views/POSLockScreen';
import ClinicAlertModal from './components/ClinicAlertModal';

// Medical preset test snapshots (Endoscopy / Colonoscopy Scans)
const MEDICAL_PRESETS = [
  {
    id: 'endo_1',
    name: 'Endoscopy: Normal Gastric Mucosa',
    type: 'Endoscopy',
    url: 'https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'endo_2',
    name: 'Endoscopy: Antral Gastritis (Inflamed)',
    type: 'Endoscopy',
    url: 'https://images.unsplash.com/photo-1631815541552-b5868487e273?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'colo_1',
    name: 'Colonoscopy: Normal Descending Colon',
    type: 'Colonoscopy',
    url: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'colo_2',
    name: 'Colonoscopy: Sigmoid Polyp Detected',
    type: 'Colonoscopy',
    url: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=600',
  }
];

// Initial mock patients list (set to empty for production live use)
const INITIAL_PATIENTS = [];

function App() {
  const [patients, setPatients] = useState(() => {
    try {
      const saved = localStorage.getItem('dr_zain_patients');
      return saved ? JSON.parse(saved) : INITIAL_PATIENTS;
    } catch (e) {
      console.warn('LocalStorage access denied. Using in-memory state.', e);
      return INITIAL_PATIENTS;
    }
  });

  const [activeRole, setActiveRole] = useState(null); // null (terminal switcher), receptionist, lady_assistant, doctor, lounge_tv
  const [unlockedRoles, setUnlockedRoles] = useState({
    receptionist: false,
    lady_assistant: false,
    doctor: false
  });
  const [tokenCounter, setTokenCounter] = useState(() => {
    try {
      const saved = localStorage.getItem('dr_zain_token_counter');
      return saved ? Number(saved) : 1;
    } catch (e) {
      return 1;
    }
  });

  // Global Custom Alert Popup Modal State
  const [alertConfig, setAlertConfig] = useState({
    isOpen: false,
    message: '',
    type: 'error',
    showCancel: false,
    onConfirm: null,
    confirmLabel: 'OK / ٹھیک ہے',
    cancelLabel: 'Cancel / کینسل'
  });

  const showAlert = (message, type = 'error', extraProps = {}) => {
    setAlertConfig({
      isOpen: true,
      message,
      type,
      showCancel: false,
      onConfirm: null,
      confirmLabel: 'OK / ٹھیک ہے',
      cancelLabel: 'Cancel / کینسل',
      ...extraProps
    });
  };

  const closeAlert = () => {
    setAlertConfig(prev => ({ ...prev, isOpen: false }));
  };

  const handleLockSessionRequest = () => {
    showAlert(
      'Are you sure you want to lock this session and exit?\nUnsaved workspace details will be lost.',
      'info',
      {
        showCancel: true,
        confirmLabel: 'Yes, Lock & Exit / ہاں، بند کریں',
        cancelLabel: 'No, Keep Working / کینسل',
        onConfirm: () => {
          // Lock current terminal and return to central switcher
          setUnlockedRoles(prev => {
            const updated = { ...prev };
            if (activeRole) updated[activeRole] = false;
            return updated;
          });
          setActiveRole(null);
          closeAlert();
        }
      }
    );
  };

  // Modal Views
  const [selectedSlipPatient, setSelectedSlipPatient] = useState(null);
  const [viewingAttachment, setViewingAttachment] = useState(null);

  // Receptionist Inputs
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [phone, setPhone] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [weight, setWeight] = useState('');
  const [bp, setBp] = useState('');
  const [temperature, setTemperature] = useState('');
  const [referredToLady, setReferredToLady] = useState(true);

  // Lady Assistant Inputs
  const [activeLadyPatient, setActiveLadyPatient] = useState(null);
  const [ladyHeartbeat, setLadyHeartbeat] = useState('78');
  const [ladyEndoscopyNotes, setLadyEndoscopyNotes] = useState('');
  const [ladyColonoscopyNotes, setLadyColonoscopyNotes] = useState('');
  const [ladyAttachments, setLadyAttachments] = useState([]);

  // Lady Assistant Direct Entry Form
  const [showLadyDirectForm, setShowLadyDirectForm] = useState(false);

  // Doctor Inputs
  const [activeDocPatient, setActiveDocPatient] = useState(null);
  const [docDiagnosis, setDocDiagnosis] = useState('');
  const [docPrescription, setDocPrescription] = useState('');
  const [docPresentingComplaints, setDocPresentingComplaints] = useState('');
  const [docClinicalFeatures, setDocClinicalFeatures] = useState('');
  const [docSuggestedTests, setDocSuggestedTests] = useState('');
  const [docMedicines, setDocMedicines] = useState([]);
  const [docFollowUp, setDocFollowUp] = useState('2');
  const [docPrecautions, setDocPrecautions] = useState('چاول، چینی، بوتل، بیکری اشیاء، اور زیادہ میٹھے پھلوں سے مکمل پرہیز کریں۔ پھلوں میں صرف آدھا سیب یا دو امرود کھائیں۔ چینی کی جگہ مصنوعی مٹھاس استعمال کی جا سکتی ہے۔');

  // Input builders for dynamic medicine addition
  const [medName, setMedName] = useState('');
  const [medMorning, setMedMorning] = useState('1');
  const [medNoon, setMedNoon] = useState('0');
  const [medEvening, setMedEvening] = useState('1');
  const [medDays, setMedDays] = useState('Continue');
  const [medInstruction, setMedInstruction] = useState('کھانے کے بعد');

  // Persist to Local Storage safely
  useEffect(() => {
    try {
      localStorage.setItem('dr_zain_patients', JSON.stringify(patients));
      localStorage.setItem('dr_zain_token_counter', tokenCounter.toString());
    } catch (e) {
      // Silently catch storage quota or security errors
    }
  }, [patients, tokenCounter]);

  // Keep queues reactive and pick active patients automatically
  useEffect(() => {
    const ladyQueue = patients.filter(p => p.stage === 'Lady Assistant Queue');
    if (ladyQueue.length > 0 && !activeLadyPatient) {
      handleSelectLadyPatient(ladyQueue[0]);
    } else if (ladyQueue.length === 0) {
      setActiveLadyPatient(null);
    }

    const docQueue = patients.filter(p => p.stage === 'Doctor Queue');
    if (docQueue.length > 0 && !activeDocPatient) {
      handleSelectDocPatient(docQueue[0]);
    } else if (docQueue.length === 0) {
      setActiveDocPatient(null);
    }
  }, [patients]);

  // Clinical Auto-Lock on Inactivity (10 minutes)
  useEffect(() => {
    // Only run inactivity timer if there is an active role and it is unlocked (and it is not lounge_tv)
    if (!activeRole || activeRole === 'lounge_tv' || !unlockedRoles[activeRole]) return;

    let timeoutId;

    const resetInactivityTimer = () => {
      if (timeoutId) clearTimeout(timeoutId);
      
      // 10 minutes = 10 * 60 * 1000 = 600,000 milliseconds
      timeoutId = setTimeout(() => {
        // Lock currently active role and go to switcher
        setUnlockedRoles(prev => ({ ...prev, [activeRole]: false }));
        setActiveRole(null);
        showAlert('Terminal session auto-locked due to 10 minutes of inactivity.', 'info');
      }, 600000);
    };

    // Initialize timer
    resetInactivityTimer();

    // Listen to user inputs/interactions
    const events = ['mousemove', 'mousedown', 'keypress', 'scroll', 'touchstart'];
    const handleActivity = () => resetInactivityTimer();

    events.forEach(eventName => {
      window.addEventListener(eventName, handleActivity);
    });

    // Cleanup listeners and timer
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      events.forEach(eventName => {
        window.removeEventListener(eventName, handleActivity);
      });
    };
  }, [activeRole, unlockedRoles]);

  // Register Patient
  const handleRegisterPatient = (directToLady = false, genderOverride = null) => {
    const finalGender = genderOverride || gender;
    if (!name || !age || !phone || !finalGender) {
      showAlert('Incomplete Details: Name, Age, Phone Number, and Gender are required!', 'error');
      return;
    }

    const isFemale = finalGender === 'Female';
    const finalRefLady = isFemale && (referredToLady || directToLady);

    const prefix = finalRefLady ? 'F-' : 'T-';
    const newToken = `${prefix}${tokenCounter}`;
    setTokenCounter(prev => prev + 1);

    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newPatient = {
      id: `pat_${Date.now()}`,
      token: newToken,
      name,
      age,
      gender: finalGender,
      phone,
      emergencyContact: emergencyContact || 'N/A',
      weight: weight || 'N/A',
      bp: bp || 'N/A',
      temperature: temperature || 'N/A',
      heartbeat: isFemale ? 'N/A' : '80',
      stage: finalRefLady ? 'Lady Assistant Queue' : 'Doctor Queue',
      referredToLady: finalRefLady,
      ladyAssistantVitals: null,
      attachments: [],
      diagnosis: '',
      prescription: '',
      timeIn: currentTime
    };

    setPatients(prev => [newPatient, ...prev]);
    setSelectedSlipPatient(newPatient); // Open slip immediately for print

    // Reset fields
    setName('');
    setAge('');
    setGender('');
    setPhone('');
    setEmergencyContact('');
    setWeight('');
    setBp('');
    setTemperature('');
  };

  // Lady Assistant Direct Entry Mode
  const handleLadyDirectRegister = () => {
    handleRegisterPatient(true, 'Female');
    setShowLadyDirectForm(false);
  };

  // Select patient in Lady assistant
  const handleSelectLadyPatient = (patient) => {
    setActiveLadyPatient(patient);
    setLadyHeartbeat(patient.heartbeat !== 'N/A' ? patient.heartbeat : '78');
    setLadyEndoscopyNotes(patient.ladyAssistantVitals?.endoscopyNotes || '');
    setLadyColonoscopyNotes(patient.ladyAssistantVitals?.colonoscopyNotes || '');
    setLadyAttachments(patient.attachments || []);
  };

  // Select preset scan for lady assistant
  const toggleLadyAttachment = (preset) => {
    const isAttached = ladyAttachments.some(a => a.id === preset.id);
    if (isAttached) {
      setLadyAttachments(prev => prev.filter(a => a.id !== preset.id));
    } else {
      setLadyAttachments(prev => [...prev, preset]);
    }
  };

  // Forward to doctor
  const handleForwardToDoctor = () => {
    if (!activeLadyPatient) return;

    const procedures = [];
    if (ladyEndoscopyNotes) procedures.push('Endoscopy');
    if (ladyColonoscopyNotes) procedures.push('Colonoscopy');

    setPatients(prev => prev.map(p => {
      if (p.id === activeLadyPatient.id) {
        return {
          ...p,
          heartbeat: ladyHeartbeat,
          stage: 'Doctor Queue',
          attachments: ladyAttachments,
          ladyAssistantVitals: {
            heartbeat: ladyHeartbeat,
            endoscopyNotes: ladyEndoscopyNotes || 'Gastric scope study normal.',
            colonoscopyNotes: ladyColonoscopyNotes || 'N/A',
            proceduresDone: procedures
          }
        };
      }
      return p;
    }));

    showAlert(`${activeLadyPatient.name} (${activeLadyPatient.token}) has been forwarded to the Doctor Cabin queue.`, 'success');
    setActiveLadyPatient(null);
    setLadyEndoscopyNotes('');
    setLadyColonoscopyNotes('');
    setLadyAttachments([]);
  };

  // Select patient in Doctor Dashboard
  const handleSelectDocPatient = (patient) => {
    setActiveDocPatient(patient);
    setDocDiagnosis(patient.diagnosis || '');
    setDocPrescription(patient.prescription || '');
    setDocPresentingComplaints(patient.presentingComplaints || '');
    setDocClinicalFeatures(patient.clinicalFeatures || '');
    setDocSuggestedTests(patient.suggestedTests || '');
    setDocMedicines(patient.medicines || []);
    setDocFollowUp(patient.followUpWeek || '2');
    setDocPrecautions(patient.precautions || 'چاول، چینی، بوتل، بیکری اشیاء، اور زیادہ میٹھے پھلوں سے مکمل پرہیز کریں۔ پھلوں میں صرف آدھا سیب یا دو امرود کھائیں۔ چینی کی جگہ مصنوعی مٹھاس استعمال کی جا سکتی ہے۔');
  };

  // Add Dynamic Medicine
  const handleAddMedicine = () => {
    if (!medName) {
      showAlert('Please enter the medicine name!', 'error');
      return;
    }
    const newMed = {
      id: `med_${Date.now()}`,
      name: medName,
      morning: medMorning,
      noon: medNoon,
      evening: medEvening,
      days: medDays,
      instruction: medInstruction
    };
    setDocMedicines(prev => [...prev, newMed]);
    setMedName('');
  };

  // Remove Dynamic Medicine
  const handleRemoveMedicine = (id) => {
    setDocMedicines(prev => prev.filter(m => m.id !== id));
  };

  // Finish consultation
  const handleCompleteConsultation = () => {
    if (!activeDocPatient) return;

    if (!docDiagnosis) {
      showAlert('Please complete the prescription: Diagnosis field is required!', 'error');
      return;
    }

    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const updatedPatient = {
      ...activeDocPatient,
      stage: 'Completed',
      diagnosis: docDiagnosis,
      prescription: docPrescription || 'Starcox 120mg Tab 1-0-1\nAvsar Plus 1-0-0', // fallback compatibility
      presentingComplaints: docPresentingComplaints,
      clinicalFeatures: docClinicalFeatures,
      suggestedTests: docSuggestedTests,
      medicines: docMedicines,
      followUpWeek: docFollowUp,
      precautions: docPrecautions,
      timeOut: currentTime
    };

    setPatients(prev => prev.map(p => {
      if (p.id === activeDocPatient.id) {
        return updatedPatient;
      }
      return p;
    }));

    showAlert(`${activeDocPatient.name} (${activeDocPatient.token}) consultation is successfully completed.`, 'success');
    setSelectedSlipPatient(updatedPatient); // Auto open the final gorgeous printable prescription sheet!
    setActiveDocPatient(null);
    setDocDiagnosis('');
    setDocPrescription('');
    setDocPresentingComplaints('');
    setDocClinicalFeatures('');
    setDocSuggestedTests('');
    setDocMedicines([]);
    setDocFollowUp('2');
  };

  return (
    <div className="clinic-app-wrapper">

      {/* HEADER SECTION */}
      <header className="clinic-header">
        <div className="clinic-logo-container">
          <img src={tethoscopeImg} style={{ height: '36px', width: 'auto', objectFit: 'contain', marginRight: '6px' }} alt="Stethoscope Logo" />
          <h1 className="clinic-title">DR. ZAIN DIAGNOSIS & CLINIC SYSTEM</h1>
        </div>
        <div className="live-indicator">
          <Activity size={18} />
          <span>Clinic Live Queue active</span>
        </div>
      </header>

      {/* WORKSPACE AREA */}
      <main className="workspace-container" style={{ marginTop: '20px' }}>

        {activeRole === null ? (
          /* Central Switcher Screen when no active dashboard session */
          <div style={{ maxWidth: '900px', margin: '40px auto', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <h2 style={{ fontSize: '26px', fontWeight: '950', color: '#0f172a', margin: '0 0 8px 0', letterSpacing: '0.5px' }}>
                CENTRAL CLINIC TERMINAL SWITCHER
              </h2>
              <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '800', display: 'block', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Please select your authorized workstation to proceed / اپنا سیکشن منتخب کریں
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
              
              {/* 🏢 Reception Desk */}
              <div 
                onClick={() => setActiveRole('receptionist')}
                style={{
                  backgroundColor: '#ffffff',
                  border: '2px solid #cbd5e1',
                  borderRadius: '24px',
                  padding: '35px 25px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: 'none'
                }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = '#2563eb'; e.currentTarget.style.backgroundColor = '#f8fafc'; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.backgroundColor = '#ffffff'; }}
              >
                <div style={{ display: 'inline-flex', backgroundColor: '#e0f2fe', color: '#2563eb', padding: '18px', borderRadius: '50%', marginBottom: '20px' }}>
                  <UserPlus size={36} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: '900', color: '#0f172a', margin: '0 0 6px 0' }}>Reception Desk</h3>
                <span style={{ fontSize: '11px', fontWeight: '850', color: '#2563eb', backgroundColor: '#e0f2fe', padding: '4px 12px', borderRadius: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Stage 1 Terminal
                </span>
                <p style={{ fontSize: '12px', color: '#64748b', marginTop: '15px', fontWeight: '700', lineHeight: '140%' }}>
                  Patient check-in, token number generation, and slip print outs.
                </p>
              </div>

              {/* 👩‍⚕️ Lady Assistant Portal */}
              <div 
                onClick={() => setActiveRole('lady_assistant')}
                style={{
                  backgroundColor: '#ffffff',
                  border: '2px solid #cbd5e1',
                  borderRadius: '24px',
                  padding: '35px 25px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: 'none'
                }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = '#db2777'; e.currentTarget.style.backgroundColor = '#fdf2f8'; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.backgroundColor = '#ffffff'; }}
              >
                <div style={{ display: 'inline-flex', backgroundColor: '#fce7f3', color: '#db2777', padding: '18px', borderRadius: '50%', marginBottom: '20px' }}>
                  <Smile size={36} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: '900', color: '#0f172a', margin: '0 0 6px 0' }}>Lady Assistant</h3>
                <span style={{ fontSize: '11px', fontWeight: '850', color: '#db2777', backgroundColor: '#fce7f3', padding: '4px 12px', borderRadius: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Stage 2 Terminal
                </span>
                <p style={{ fontSize: '12px', color: '#64748b', marginTop: '15px', fontWeight: '700', lineHeight: '140%' }}>
                  Female wing vitals registry, endoscopy/colonoscopy reports draft.
                </p>
              </div>

              {/* 👨‍⚕️ Doctor Cabin */}
              <div 
                onClick={() => setActiveRole('doctor')}
                style={{
                  backgroundColor: '#ffffff',
                  border: '2px solid #cbd5e1',
                  borderRadius: '24px',
                  padding: '35px 25px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: 'none'
                }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = '#10b981'; e.currentTarget.style.backgroundColor = '#ecfdf5'; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.backgroundColor = '#ffffff'; }}
              >
                <div style={{ display: 'inline-flex', backgroundColor: '#d1fae5', color: '#10b981', padding: '18px', borderRadius: '50%', marginBottom: '20px' }}>
                  <Users size={36} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: '900', color: '#0f172a', margin: '0 0 6px 0' }}>Doctor Cabin</h3>
                <span style={{ fontSize: '11px', fontWeight: '850', color: '#10b981', backgroundColor: '#d1fae5', padding: '4px 12px', borderRadius: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Stage 3 Terminal
                </span>
                <p style={{ fontSize: '12px', color: '#64748b', marginTop: '15px', fontWeight: '700', lineHeight: '140%' }}>
                  Primary consultations, diagnostic tools, and print prescription sheets.
                </p>
              </div>

              {/* 📺 Lounge TV Display */}
              <div 
                onClick={() => setActiveRole('lounge_tv')}
                style={{
                  backgroundColor: '#ffffff',
                  border: '2px solid #cbd5e1',
                  borderRadius: '24px',
                  padding: '35px 25px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: 'none'
                }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.backgroundColor = '#eef2ff'; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.backgroundColor = '#ffffff'; }}
              >
                <div style={{ display: 'inline-flex', backgroundColor: '#e0e7ff', color: '#6366f1', padding: '18px', borderRadius: '50%', marginBottom: '20px' }}>
                  <Tv size={36} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: '900', color: '#0f172a', margin: '0 0 6px 0' }}>Lounge TV</h3>
                <span style={{ fontSize: '11px', fontWeight: '850', color: '#6366f1', backgroundColor: '#e0e7ff', padding: '4px 12px', borderRadius: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Lounge Screen
                </span>
                <p style={{ fontSize: '12px', color: '#64748b', marginTop: '15px', fontWeight: '700', lineHeight: '140%' }}>
                  LED calling board and waiting queues list for lounge patient display.
                </p>
              </div>

            </div>
          </div>
        ) : activeRole !== 'lounge_tv' && !unlockedRoles[activeRole] ? (
          <POSLockScreen
            role={activeRole}
            onUnlock={(role) => setUnlockedRoles(prev => ({ ...prev, [role]: true }))}
            onBack={() => setActiveRole(null)}
          />
        ) : (
          <>
            {activeRole !== 'lounge_tv' && (
              <div 
                className="authorized-session-bar"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: '#ffffff',
                  border: '1.5px solid #cbd5e1',
                  borderRadius: '16px',
                  padding: '12px 20px',
                  marginBottom: '20px',
                  boxShadow: 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{
                    width: '10px',
                    height: '10px',
                    backgroundColor: '#10b981',
                    borderRadius: '50%',
                    display: 'inline-block',
                    animation: 'pulse 1.5s infinite'
                  }}></span>
                  <span style={{ fontSize: '14px', fontWeight: '850', color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Active Authorized Terminal: {activeRole === 'receptionist' ? 'Reception Desk' : activeRole === 'lady_assistant' ? 'Lady Assistant Portal' : 'Doctor Cabin'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleLockSessionRequest}
                  style={{
                    backgroundColor: '#fee2e2',
                    color: '#dc2626',
                    border: '1px solid #fecaca',
                    borderRadius: '10px',
                    padding: '8px 16px',
                    fontSize: '12.5px',
                    fontWeight: '900',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.2s ease',
                    outline: 'none'
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#fecaca'; }}
                  onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#fee2e2'; }}
                >
                  🔒 Lock & Exit Terminal
                </button>
              </div>
            )}

            {activeRole === 'lounge_tv' && (
              <div 
                className="authorized-session-bar"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: '#ffffff',
                  border: '1.5px solid #cbd5e1',
                  borderRadius: '16px',
                  padding: '12px 20px',
                  marginBottom: '20px',
                  boxShadow: 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{
                    width: '10px',
                    height: '10px',
                    backgroundColor: '#6366f1',
                    borderRadius: '50%',
                    display: 'inline-block',
                    animation: 'pulse 1.5s infinite'
                  }}></span>
                  <span style={{ fontSize: '14px', fontWeight: '850', color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    📺 Lounge TV Public Display Board
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveRole(null)}
                  style={{
                    backgroundColor: '#f1f5f9',
                    color: '#475569',
                    border: '1px solid #cbd5e1',
                    borderRadius: '10px',
                    padding: '8px 16px',
                    fontSize: '12.5px',
                    fontWeight: '900',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.2s ease',
                    outline: 'none'
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#e2e8f0'; }}
                  onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; }}
                >
                  ⬅️ Back to switcher
                </button>
              </div>
            )}

            {activeRole === 'receptionist' && (
              <ReceptionistDashboard
                name={name} setName={setName}
                age={age} setAge={setAge}
                gender={gender} setGender={setGender}
                phone={phone} setPhone={setPhone}
                emergencyContact={emergencyContact} setEmergencyContact={setEmergencyContact}
                weight={weight} setWeight={setWeight}
                bp={bp} setBp={setBp}
                temperature={temperature} setTemperature={setTemperature}
                referredToLady={referredToLady} setReferredToLady={setReferredToLady}
                patients={patients}
                handleRegisterPatient={handleRegisterPatient}
                setSelectedSlipPatient={setSelectedSlipPatient}
              />
            )}

            {activeRole === 'lady_assistant' && (
              <LadyAssistantDashboard
                showLadyDirectForm={showLadyDirectForm} setShowLadyDirectForm={setShowLadyDirectForm}
                name={name} setName={setName}
                age={age} setAge={setAge}
                phone={phone} setPhone={setPhone}
                weight={weight} setWeight={setWeight}
                bp={bp} setBp={setBp}
                temperature={temperature} setTemperature={setTemperature}
                patients={patients}
                activeLadyPatient={activeLadyPatient} setActiveLadyPatient={setActiveLadyPatient}
                handleSelectLadyPatient={handleSelectLadyPatient}
                handleLadyDirectRegister={handleLadyDirectRegister}
                ladyHeartbeat={ladyHeartbeat} setLadyHeartbeat={setLadyHeartbeat}
                ladyEndoscopyNotes={ladyEndoscopyNotes} setLadyEndoscopyNotes={setLadyEndoscopyNotes}
                ladyColonoscopyNotes={ladyColonoscopyNotes} setLadyColonoscopyNotes={setLadyColonoscopyNotes}
                ladyAttachments={ladyAttachments} setLadyAttachments={setLadyAttachments}
                toggleLadyAttachment={toggleLadyAttachment}
                handleForwardToDoctor={handleForwardToDoctor}
                MEDICAL_PRESETS={MEDICAL_PRESETS}
              />
            )}

            {activeRole === 'doctor' && (
              <DoctorDashboard
                patients={patients}
                activeDocPatient={activeDocPatient}
                setActiveDocPatient={setActiveDocPatient}
                handleSelectDocPatient={handleSelectDocPatient}
                setSelectedSlipPatient={setSelectedSlipPatient}
                docDiagnosis={docDiagnosis}
                setDocDiagnosis={setDocDiagnosis}
                docPrescription={docPrescription}
                setDocPrescription={setDocPrescription}
                docPresentingComplaints={docPresentingComplaints}
                setDocPresentingComplaints={setDocPresentingComplaints}
                docClinicalFeatures={docClinicalFeatures}
                setDocClinicalFeatures={setDocClinicalFeatures}
                docSuggestedTests={docSuggestedTests}
                setDocSuggestedTests={setDocSuggestedTests}
                docMedicines={docMedicines}
                setDocMedicines={setDocMedicines}
                docFollowUp={docFollowUp}
                setDocFollowUp={setDocFollowUp}
                docPrecautions={docPrecautions}
                setDocPrecautions={setDocPrecautions}
                medName={medName}
                setMedName={setMedName}
                medMorning={medMorning}
                setMedMorning={setMedMorning}
                medNoon={medNoon}
                setMedNoon={setMedNoon}
                medEvening={medEvening}
                setMedEvening={setMedEvening}
                medDays={medDays}
                setMedDays={setMedDays}
                medInstruction={medInstruction}
                setMedInstruction={setMedInstruction}
                handleAddMedicine={handleAddMedicine}
                handleRemoveMedicine={handleRemoveMedicine}
                handleCompleteConsultation={handleCompleteConsultation}
              />
            )}

            {activeRole === 'lounge_tv' && (
              <LoungeTVDashboard patients={patients} />
            )}
          </>
        )}

      </main>

      {/* PRINT POPUP MODAL */}
      <PrintableSlipModal
        selectedSlipPatient={selectedSlipPatient}
        setSelectedSlipPatient={setSelectedSlipPatient}
      />

      {/* LIGHTBOX PRESET SCAN VIEWER */}
      {viewingAttachment && (
        <div className="clinic-modal-overlay" onClick={() => setViewingAttachment(null)}>
          <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-img-viewer">
              <img src={viewingAttachment.url} alt="Scope scan HD zoom" />
            </div>
            <div className="lightbox-metadata-strip">
              <span className="lightbox-photo-name">{viewingAttachment.name}</span>
              <div className="lightbox-photo-type">{viewingAttachment.type} Snapshot</div>
            </div>
            <button className="lightbox-close-btn" onClick={() => setViewingAttachment(null)}>
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      {/* GLOBAL CUSTOM CLINIC ALERT POPUP */}
      <ClinicAlertModal
        isOpen={alertConfig.isOpen}
        message={alertConfig.message}
        type={alertConfig.type}
        onClose={closeAlert}
        showCancel={alertConfig.showCancel}
        onConfirm={alertConfig.onConfirm}
        confirmLabel={alertConfig.confirmLabel}
        cancelLabel={alertConfig.cancelLabel}
      />

    </div>
  );
}

export default App;
