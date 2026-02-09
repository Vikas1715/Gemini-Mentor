import { useNavigate } from 'react-router-dom';

export default function FeatureCard({ icon, title, description, path }) {
  const navigate = useNavigate();

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '15px',
      padding: '40px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
      textAlign: 'center',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      minWidth: '250px',
      border: '2px solid transparent',
      position: 'relative',
      overflow: 'hidden'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-15px)';
      e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.15)';
      e.currentTarget.style.borderColor = '#667eea';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
      e.currentTarget.style.borderColor = 'transparent';
    }}
    >
      <div style={{
        fontSize: 'clamp(40px, 8vw, 60px)',
        marginBottom: '20px',
        animation: 'bounce 0.6s ease'
      }}>
        {icon}
      </div>
      <h3 style={{
        color: '#333',
        fontSize: 'clamp(18px, 4vw, 22px)',
        marginBottom: '15px',
        fontWeight: '700'
      }}>
        {title}
      </h3>
      <p style={{
        color: '#666',
        fontSize: 'clamp(13px, 2vw, 15px)',
        lineHeight: '1.6',
        marginBottom: '25px'
      }}>
        {description}
      </p>
      <button
        onClick={() => navigate(path)}
        style={{
          backgroundColor: '#667eea',
          color: 'white',
          border: 'none',
          padding: '12px 30px',
          borderRadius: '50px',
          fontSize: 'clamp(13px, 2vw, 14px)',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.3s',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#764ba2';
          e.target.style.transform = 'translateX(5px)';
          e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#667eea';
          e.target.style.transform = 'translateX(0)';
          e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
        }}
      >
        Get Started →
      </button>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
