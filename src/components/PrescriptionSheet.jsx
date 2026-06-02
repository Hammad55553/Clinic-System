import React from 'react';

export default function PrescriptionSheet({
  presentingComplaints,
  clinicalFeatures,
  suggestedTests,
  diagnosis,
  medicines = [],
  isModal = false
}) {
  const cellFontSize = isModal ? undefined : '12px';
  const paddingSize = isModal ? undefined : '6px 4px';
  const instructionColor = isModal ? '#334155' : '#475569';
  const headerFontSize = isModal ? undefined : '12px';
  const boldDiagnosisFontSize = isModal ? undefined : '13px';

  return (
    <div className="prescription-body-grid" style={isModal ? {} : { minHeight: '300px', marginTop: '15px', gap: '20px' }}>
      {/* Left Side */}
      <div className="body-left-diagnostic-column" style={isModal ? {} : { paddingRight: '10px' }}>
        <div className="diagnostic-block-section">
          <span className="diagnostic-section-header">PRESENTING COMPLAINTS</span>
          <span className="diagnostic-section-content" style={cellFontSize ? { fontSize: cellFontSize } : {}}>
            {presentingComplaints || (isModal ? 'N/A' : 'Complaints details...')}
          </span>
        </div>

        <div className="diagnostic-block-section">
          <span className="diagnostic-section-header">CLINICAL FEATURES</span>
          <span className="diagnostic-section-content" style={cellFontSize ? { fontSize: cellFontSize } : {}}>
            {clinicalFeatures || (isModal ? 'N/A' : 'Labs / Test specs...')}
          </span>
        </div>

        <div className="diagnostic-block-section">
          <span className="diagnostic-section-header">TESTS</span>
          <span className="diagnostic-section-content" style={cellFontSize ? { fontSize: cellFontSize } : {}}>
            {suggestedTests || (isModal ? 'N/A' : 'Suggested tests...')}
          </span>
        </div>

        <div className="diagnostic-block-section">
          <span className="diagnostic-section-header">DIAGNOSIS</span>
          <span className={isModal ? "diagnostic-section-content-bold" : "diagnostic-section-content-bold"} style={boldDiagnosisFontSize ? { fontSize: boldDiagnosisFontSize } : {}}>
            {diagnosis || (isModal ? 'N/A' : 'Diagnosis details...')}
          </span>
        </div>
      </div>

      {/* Right Side Medicines Table */}
      <div className="body-right-medicines-column">
        <table className="prescription-medicines-table">
          <thead>
            <tr>
              <th style={{ textAlign: 'left', width: '45%' }}>MEDICINES</th>
              <th className="dose-th">صبح<br /><span>Morning</span></th>
              <th className="dose-th">دوپہر<br /><span>Noon</span></th>
              <th className="dose-th">شام<br /><span>Evening</span></th>
              <th className="dose-th">دن<br /><span>Days</span></th>
            </tr>
          </thead>
          <tbody>
            {medicines && medicines.length > 0 ? (
              medicines.map((m) => (
                <tr key={m.id} className="med-row-main" style={{ borderBottom: '1px dotted #94a3b8' }}>
                  <td className="med-name-cell" style={paddingSize ? { fontSize: cellFontSize, padding: paddingSize } : {}}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: '900' }}>{m.name}</span>
                      {m.instruction && (
                        <span style={{ fontSize: isModal ? '12px' : '11px', color: instructionColor, textAlign: 'right', direction: 'rtl', marginTop: '2px', fontWeight: '500', fontFamily: "'Noto Nastaliq Urdu', 'Jameel Noori Nastaleeq', 'Urdu Typesetting', serif" }}>
                          {m.instruction}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="med-dose-cell" style={isModal ? {} : { fontSize: cellFontSize, textAlign: 'center', padding: '6px' }}>{m.morning}</td>
                  <td className="med-dose-cell" style={isModal ? {} : { fontSize: cellFontSize, textAlign: 'center', padding: '6px' }}>{m.noon}</td>
                  <td className="med-dose-cell" style={isModal ? {} : { fontSize: cellFontSize, textAlign: 'center', padding: '6px' }}>{m.evening}</td>
                  <td className="med-days-cell" style={isModal ? {} : { fontSize: cellFontSize, textAlign: 'center', padding: '6px' }}>{m.days}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ padding: isModal ? '20px' : '30px', textAlign: 'center', fontSize: isModal ? undefined : '11px', color: '#64748b' }}>
                  {isModal ? 'No medicines added to this prescription sheet.' : 'Select packs or add medicines from the left panel.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
