export default function ProblemTypeSelector({ onSelect }) {
  const types = [
    { id: 'code', label: 'Code Debugging', desc: 'Debug errors in your code with detailed explanations', color: '#3b82f6' },
    { id: 'math', label: 'Mathematical', desc: 'Step-by-step math problem solving and verification', color: '#10b981' },
    { id: 'logic', label: 'Logical Reasoning', desc: 'Analyze reasoning problems and logical puzzles', color: '#f59e0b' },
    { id: 'mixed', label: 'Mixed Mode', desc: 'Code + Logic combined analysis', color: '#8b5cf6' },
  ];

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        {types.map((type) => (
          <button
            key={type.id}
            onClick={() => onSelect(type.id)}
            style={{
              padding: 24,
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius)',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = type.color;
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = `0 6px 24px ${type.color}15`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-color)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: type.color, marginBottom: 14 }} />
            <h4 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>{type.label}</h4>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.4 }}>{type.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
