import { useState } from 'react';

export default function SmartAddOns({ onAddOnsChange }) {
  const [addOns, setAddOns] = useState({
    'Explain Like I\'m 5': false,
    'Interview Perspective': false,
    'Show Only Mistake': false,
    'Include Code Comments': true
  });

  const addOnDescriptions = {
    'Explain Like I\'m 5': '🍼 Simplify explanation with everyday language',
    'Interview Perspective': '💼 Frame answer for interview context',
    'Show Only Mistake': '⚡ Skip to just the problem and fix',
    'Include Code Comments': '📝 Add detailed comments in code'
  };

  const handleToggle = (addOn) => {
    const updated = { ...addOns, [addOn]: !addOns[addOn] };
    setAddOns(updated);
    if (onAddOnsChange) {
      onAddOnsChange(updated);
    }
  };

  return (
    <div style={{
      maxWidth: '1000px',
      margin: '30px auto',
      padding: '25px',
      backgroundColor: '#f8f9ff',
      borderRadius: '12px',
      border: '2px solid #e0e7ff'
    }}>
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#667eea', fontSize: '18px' }}>
          🎛️ Smart Add-Ons
        </h3>
        <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>
          Customize how I explain the solution to you
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
        {Object.entries(addOns).map(([addOn, isEnabled]) => (
          <div
            key={addOn}
            onClick={() => handleToggle(addOn)}
            style={{
              padding: '16px',
              backgroundColor: isEnabled ? '#e8eeff' : '#fff',
              border: isEnabled ? '2px solid #667eea' : '2px solid #ddd',
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
            onMouseEnter={(e) => {
              if (!isEnabled) {
                e.currentTarget.style.borderColor = '#ccc';
                e.currentTarget.style.backgroundColor = '#f5f5f5';
              }
            }}
            onMouseLeave={(e) => {
              if (!isEnabled) {
                e.currentTarget.style.borderColor = '#ddd';
                e.currentTarget.style.backgroundColor = '#fff';
              }
            }}
          >
            {/* Custom Checkbox */}
            <div
              style={{
                width: '24px',
                height: '24px',
                minWidth: '24px',
                borderRadius: '6px',
                border: '2px solid #667eea',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: isEnabled ? '#667eea' : '#fff',
                transition: 'all 0.2s'
              }}
            >
              {isEnabled && <span style={{ color: 'white', fontWeight: 'bold', fontSize: '14px' }}>✓</span>}
            </div>

            {/* Label and Description */}
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '700', color: '#333', marginBottom: '4px' }}>
                {addOn}
              </div>
              <div style={{ fontSize: '12px', color: '#999' }}>
                {addOnDescriptions[addOn]}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info Box */}
      <div
        style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          borderLeft: '4px solid #667eea',
          fontSize: '13px',
          color: '#666'
        }}
      >
        <strong style={{ color: '#667eea' }}>💡 Tip:</strong> These settings apply to future explanations in this session.
        You can always adjust them before submitting a new problem.
      </div>
    </div>
  );
}
