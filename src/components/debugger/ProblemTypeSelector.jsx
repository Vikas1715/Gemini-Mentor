export default function ProblemTypeSelector({ onSelect }) {
  const types = [
    { id: 'code', icon: '🧠', label: 'Code Debugging', fullLabel: '🧠 Code Debugging', desc: 'Debug coding errors' },
    { id: 'math', icon: '➗', label: 'Mathematical', fullLabel: '➗ Mathematical', desc: 'Solve math problems' },
    { id: 'logic', icon: '🧩', label: 'Logical/Reasoning', fullLabel: '🧩 Logical/Reasoning', desc: 'Reasoning problems' },
    { id: 'mixed', icon: '🔀', label: 'Mixed Mode', fullLabel: '🔀 Mixed Mode', desc: 'Code + Logic' }
  ];

  return (
    <div style={{
      padding: '30px',
      backgroundColor: '#f8f9fa',
      borderRadius: '15px',
      marginBottom: '30px',
      maxWidth: '1000px',
      margin: '0 auto 30px'
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px'
      }}>
        {types.map((type) => (
          <button
            key={type.id}
            onClick={() => onSelect(type.fullLabel)}
            style={{
              padding: '25px',
              backgroundColor: 'white',
              color: '#333',
              border: '2px solid #ddd',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              textAlign: 'center',
              boxShadow: 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#667eea';
              e.currentTarget.style.backgroundColor = '#f0f3ff';
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#ddd';
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>{type.icon}</div>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: '700', color: '#333' }}>
              {type.label}
            </h4>
            <p style={{ margin: 0, fontSize: '13px', color: '#999' }}>{type.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
