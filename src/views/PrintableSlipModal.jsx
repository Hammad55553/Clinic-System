import React from 'react';
import { Printer, Stethoscope } from 'lucide-react';
import LetterheadHeader from '../components/LetterheadHeader';
import LetterheadFooter from '../components/LetterheadFooter';
import PatientMetadataGrid from '../components/PatientMetadataGrid';
import PrescriptionSheet from '../components/PrescriptionSheet';
import tethoscopeImg from '../assets/tethoscope.png';

export default function PrintableSlipModal({ selectedSlipPatient, setSelectedSlipPatient }) {
  if (!selectedSlipPatient) return null;

  return (
    <div className="clinic-modal-overlay">
      <div className="printable-slip-wrapper" style={{ width: selectedSlipPatient.stage === 'Completed' ? '850px' : '420px', maxWidth: '100%' }}>

        {/* 1. DOCTOR CLINICAL PRESCRIPTION SHEET (Identical to User Image) */}
        {selectedSlipPatient.stage === 'Completed' ? (
          <div className="medical-prescription-sheet">
            <table className="print-layout-table" style={{ width: '100%', borderCollapse: 'collapse', border: 'none', height: '100%' }}>
              <thead>
                <tr>
                  <td style={{ border: 'none', padding: 0 }}>
                    <LetterheadHeader />
                    <PatientMetadataGrid patient={selectedSlipPatient} isCompleted={true} />
                  </td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ border: 'none', padding: 0, verticalAlign: 'top' }}>
                    <PrescriptionSheet
                      presentingComplaints={selectedSlipPatient.presentingComplaints}
                      clinicalFeatures={selectedSlipPatient.clinicalFeatures}
                      suggestedTests={selectedSlipPatient.suggestedTests}
                      diagnosis={selectedSlipPatient.diagnosis}
                      medicines={selectedSlipPatient.medicines}
                      isModal={true}
                    />
                  </td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td style={{ border: 'none', padding: 0, verticalAlign: 'bottom' }}>
                    <div className="prescription-precautions-footer" style={{ marginTop: '12px' }}>
                      <div className="precautions-header">FOLLOW UP INSTRUCTION - پرہیز:</div>
                      <div className="precautions-urdu-box">
                        {selectedSlipPatient.precautions}
                      </div>
                    </div>

                    <div className="prescription-legal-footer" style={{ marginTop: '12px', marginBottom: '10px' }}>
                      <div className="not-valid-court">Not valid for court.</div>
                      <div className="followup-weeks-bar">
                        <strong>{selectedSlipPatient.followUpWeek || 0}</strong> ہفتے کے بعد دوبارہ چیک کروائیں۔
                      </div>
                    </div>

                    <LetterheadFooter />
                  </td>
                </tr>
              </tfoot>
            </table>

            {/* Actions row (Hidden during printing) */}
            <div className="slip-actions-bar slip-no-print" style={{ marginTop: '20px' }}>
              <button className="btn-slip-action btn-slip-cancel" onClick={() => setSelectedSlipPatient(null)}>
                Close
              </button>
              <button className="btn-slip-action btn-slip-print" onClick={() => window.print()}>
                <Printer size={16} />
                Print Prescription
              </button>
            </div>

          </div>
        ) : (

          /* 2. RECEPTIONIST CHECK-IN TOKEN SLIP */
          <div className="medical-slip-paper">
            <div style={{ position: 'relative', zIndex: 1 }}>

              <div className="slip-header-block">
                <img src={tethoscopeImg} style={{ height: '36px', width: 'auto', objectFit: 'contain', marginRight: '6px' }} alt="Stethoscope Logo" />
                <div>
                  <span className="slip-clinic-name">DR. ZAIN CLINIC</span>
                  <div className="slip-clinic-sub">High Precision Diagnostics</div>
                </div>
              </div>

              <div className="slip-dashed-divider" />

              <div className="slip-token-container">
                <span className="slip-token-number">{selectedSlipPatient.token}</span>
                <span className="slip-token-tag">TOKEN NO</span>
              </div>

              <div className="slip-dashed-divider" />

              <div className="slip-info-row">
                <span>Patient:</span>
                <span>{selectedSlipPatient.name}</span>
              </div>
              <div className="slip-info-row">
                <span>Age / Sex:</span>
                <span>{selectedSlipPatient.age}y / {selectedSlipPatient.gender}</span>
              </div>
              <div className="slip-info-row">
                <span>Phone Number:</span>
                <span>{selectedSlipPatient.phone}</span>
              </div>
              <div className="slip-info-row">
                <span>Emergency No:</span>
                <span>{selectedSlipPatient.emergencyContact}</span>
              </div>

              <div className="slip-dashed-divider" />

              <div className="slip-info-row">
                <span>Weight (Wazn):</span>
                <span>{selectedSlipPatient.weight} kg</span>
              </div>
              <div className="slip-info-row">
                <span>Blood Pressure:</span>
                <span>{selectedSlipPatient.bp}</span>
              </div>
              <div className="slip-info-row">
                <span>Fever (Temp):</span>
                <span>{selectedSlipPatient.temperature} °F</span>
              </div>

              <div className="slip-dashed-divider" />
              <div className="slip-footer-prompt">Lounge area me intezar karein. Aapka Token call kiya jaye ga.</div>
              <div className="slip-footer-timestamp">{selectedSlipPatient.timeIn}</div>

              {/* Actions row */}
              <div className="slip-actions-bar slip-no-print">
                <button className="btn-slip-action btn-slip-cancel" onClick={() => setSelectedSlipPatient(null)}>
                  Close
                </button>
                <button className="btn-slip-action btn-slip-print" onClick={() => window.print()}>
                  <Printer size={16} />
                  Print Token
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
