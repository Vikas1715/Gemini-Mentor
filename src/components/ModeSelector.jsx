import { useNavigate } from 'react-router-dom';

export default function ModeSelector() {
  const navigate = useNavigate();

  const buttonStyle = {
    padding: '10px 20px',
    margin: '10px 5px',
    fontSize: '16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <button style={buttonStyle} onClick={() => navigate('/interview')}>Interview Coach</button>
      <button style={buttonStyle} onClick={() => navigate('/study')}>Study Project</button>
      <button style={buttonStyle} onClick={() => navigate('/debugger')}>Thinking Debugger</button>
    </div>
  );
}
