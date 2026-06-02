import React from 'react';
import { AlertTriangle, CheckCircle, Clipboard, Lock, X } from 'lucide-react';

export default function ClinicAlertModal({ 
  isOpen, 
  message, 
  type = 'error', 
  onClose,
  showCancel = false,
  onConfirm = null,
  confirmLabel = 'OK / ٹھیک ہے',
  cancelLabel = 'Cancel / کینسل'
}) {
  if (!isOpen) return null;

  // Decide icon and color based on alert type
  let Icon = AlertTriangle;
  let themeColor = '#2563eb'; // steel blue default
  let bgColor = '#e0f2fe';
  let borderColor = '#cbd5e1';
  let title = 'System Notification';

  if (type === 'error') {
    Icon = AlertTriangle;
    themeColor = '#dc2626'; // red
    bgColor = '#fee2e2';
    borderColor = '#fecaca';
    title = 'Action Required / توجہ فرمائیں';
  } else if (type === 'success') {
    Icon = CheckCircle;
    themeColor = '#10b981'; // green
    bgColor = '#d1fae5';
    borderColor = '#a7f3d0';
    title = 'Success / کامیابی';
  } else if (type === 'info') {
    Icon = Lock;
    themeColor = '#2563eb'; // blue
    bgColor = '#e0f2fe';
    borderColor = '#bfdbfe';
    title = 'Lock & Exit / سیشن لاک';
  }

  return (
    <div 
      className="clinic-modal-overlay" 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.5)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '20px'
      }}
      onClick={onClose}
    >
      <div 
        className="clinic-card"
        style={{
          width: '100%',
          maxWidth: '390px',
          padding: '30px 24px',
          border: '1.5px solid #cbd5e1',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          textAlign: 'center',
          boxShadow: 'none',
          animation: 'scaleUp 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            color: '#94a3b8',
            cursor: 'pointer',
            padding: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = '#475569'; }}
          onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#94a3b8'; }}
        >
          <X size={18} />
        </button>

        {/* Central Icon - Premium Rounded Square style */}
        <div 
          style={{
            display: 'inline-flex',
            backgroundColor: bgColor,
            color: themeColor,
            padding: '10px',
            borderRadius: '14px',
            marginBottom: '8px',
            border: `1.5px solid ${borderColor}`,
            animation: 'pulse 2s infinite'
          }}
        >
          <Icon size={30} />
        </div>

        {/* Title */}
        <h3 
          style={{
            fontSize: '18px',
            fontWeight: '950',
            color: '#0f172a',
            margin: '0 0 10px 0',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            fontFamily: "'Outfit', 'Inter', sans-serif"
          }}
        >
          {title}
        </h3>

        {/* Message */}
        <p 
          style={{
            fontSize: '14.5px',
            color: '#1e293b',
            fontWeight: '800',
            lineHeight: '155%',
            margin: '0 0 28px 0',
            whiteSpace: 'pre-line',
            fontFamily: "'Outfit', 'Inter', sans-serif"
          }}
        >
          {message}
        </p>

        {/* Buttons Section */}
        <div style={{ display: 'flex', gap: '14px', width: '100%' }}>
          {showCancel && (
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1,
                padding: '14px',
                borderRadius: '16px',
                backgroundColor: '#ffffff',
                color: '#475569',
                fontSize: '14.5px',
                fontWeight: '900',
                border: '2.5px solid #cbd5e1',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                outline: 'none'
              }}
              onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; e.currentTarget.style.borderColor = '#94a3b8'; }}
              onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
            >
              {cancelLabel}
            </button>
          )}
          <button
            type="button"
            onClick={onConfirm || onClose}
            style={{
              flex: 1,
              padding: '14px',
              borderRadius: '16px',
              backgroundColor: themeColor,
              color: '#ffffff',
              fontSize: '14.5px',
              fontWeight: '900',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              outline: 'none'
            }}
            onMouseOver={(e) => { e.currentTarget.style.filter = 'brightness(0.9)'; e.currentTarget.style.transform = 'scale(1.01)'; }}
            onMouseOut={(e) => { e.currentTarget.style.filter = 'none'; e.currentTarget.style.transform = 'none'; }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
