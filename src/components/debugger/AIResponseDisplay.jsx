import { useState } from 'react';

export default function AIResponseDisplay({ response, loading = false, onNewProblem }) {
  const [expandedSection, setExpandedSection] = useState(null);

  if (loading) {
    return (
      <div style={{
        maxWidth: '1000px',
        margin: '40px auto',
        textAlign: 'center',
        padding: '40px'
      }}>
        <div style={{
          fontSize: '48px',
          marginBottom: '20px',
          animation: 'spin 2s linear infinite'
        }}>⚙️</div>
        <h2 style={{ color: '#667eea', marginBottom: '10px' }}>Analyzing your problem...</h2>
        <p style={{ color: '#666' }}>Our AI is working through the 5-step debugging process</p>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (!response) {
    return null;
  }

  const sections = [
    {
      id: 'understanding',
      title: '🧠 Understanding the Problem',
      content: response.understanding,
      icon: '🔍'
    },
    {
      id: 'analysis',
      title: '📊 Analysis & Breakdown',
      content: response.analysis,
      icon: '📈'
    },
    {
      id: 'mistake',
      title: '❌ The Mistake / Issue',
      content: response.mistake,
      icon: '⚠️'
    },
    {
      id: 'solution',
      title: '✅ Corrected Solution',
      content: response.solution,
      icon: '🎯'
    },
    {
      id: 'explanation',
      title: '📝 Step-by-Step Explanation',
      content: response.explanation,
      icon: '👣'
    },
    {
      id: 'tips',
      title: '💡 Tips & Best Practices',
      content: response.tips,
      icon: '⭐'
    }
  ];

  const SectionComponent = ({ section }) => (
    <div
      style={{
        marginBottom: '20px',
        border: '2px solid #ddd',
        borderRadius: '12px',
        overflow: 'hidden',
        transition: 'all 0.3s'
      }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = '#667eea'}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = '#ddd'}
    >
      {/* Collapsible Header */}
      <button
        onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
        style={{
          width: '100%',
          padding: '18px',
          background: expandedSection === section.id
            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            : '#f8f9fa',
          color: expandedSection === section.id ? 'white' : '#333',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontWeight: '700',
          fontSize: '16px',
          transition: 'all 0.3s'
        }}
      >
        <span>{section.title}</span>
        <span style={{ fontSize: '20px' }}>
          {expandedSection === section.id ? '▼' : '▶'}
        </span>
      </button>

      {/* Content */}
      {expandedSection === section.id && (
        <div
          style={{
            padding: '20px',
            backgroundColor: '#fff',
            borderTop: '2px solid #eee',
            lineHeight: '1.8',
            color: '#555',
            maxHeight: '600px',
            overflowY: 'auto'
          }}
        >
          {typeof section.content === 'string' ? (
            <p>{section.content}</p>
          ) : Array.isArray(section.content) ? (
            <ul style={{ marginLeft: '20px' }}>
              {section.content.map((item, idx) => (
                <li key={idx} style={{ marginBottom: '10px', color: '#666' }}>
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <div>
              {Object.entries(section.content).map(([key, value]) => (
                <div key={key} style={{ marginBottom: '15px' }}>
                  <strong style={{ color: '#667eea' }}>{key}:</strong>
                  <p style={{ marginTop: '5px', color: '#666' }}>{value}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '20px' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '30px',
        borderRadius: '12px',
        marginBottom: '30px',
        textAlign: 'center'
      }}>
        <h2 style={{ margin: '0 0 10px 0', fontSize: '28px' }}>✨ AI Analysis Complete</h2>
        <p style={{ margin: '0', opacity: 0.95 }}>Follow the steps below to understand and fix your problem</p>
      </div>

      {/* Response Sections */}
      <div>
        {sections.map(section => (
          <SectionComponent key={section.id} section={section} />
        ))}
      </div>

      {/* Smart Add-Ons / Toggles Section (if needed) */}
      {response.smartAddOns && (
        <div style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#f0f3ff',
          borderRadius: '12px',
          border: '2px solid #e0e7ff'
        }}>
          <h3 style={{ marginTop: '0', color: '#667eea' }}>🎛️ Smart Add-Ons</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
            {Object.entries(response.smartAddOns).map(([addon, enabled]) => (
              <label
                key={addon}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}
              >
                <input
                  type="checkbox"
                  checked={enabled}
                  readOnly
                  style={{ marginRight: '10px', cursor: 'pointer' }}
                />
                {addon}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px',
          marginTop: '30px'
        }}
      >
        <button
          onClick={onNewProblem}
          style={{
            padding: '14px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '15px',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          🔄 Debug Another Problem
        </button>

        <button
          style={{
            padding: '14px',
            background: '#fff',
            color: '#667eea',
            border: '2px solid #667eea',
            borderRadius: '8px',
            fontSize: '15px',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#f0f3ff';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#fff';
          }}
          onClick={() => {
            // Copy response to clipboard
            const text = sections.map(s => `${s.title}\n${s.content}`).join('\n\n');
            navigator.clipboard.writeText(text);
            alert('Response copied to clipboard!');
          }}
        >
          📋 Copy Response
        </button>

        <button
          style={{
            padding: '14px',
            background: '#fff',
            color: '#667eea',
            border: '2px solid #667eea',
            borderRadius: '8px',
            fontSize: '15px',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#f0f3ff';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#fff';
          }}
          onClick={() => {
            window.print();
          }}
        >
          🖨️ Print Response
        </button>
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          textAlign: 'center',
          borderLeft: '4px solid #667eea'
        }}
      >
        <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>
          💬 <strong>Not satisfied?</strong> Try different explanation styles or ask for more depth.
        </p>
      </div>
    </div>
  );
}
