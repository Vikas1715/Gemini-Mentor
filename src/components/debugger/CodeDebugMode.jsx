import { useState } from 'react';

export default function CodeDebuggingMode({ onSubmit }) {
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState('');
  const [errorType, setErrorType] = useState('logical');
  const [errorMessage, setErrorMessage] = useState('');
  const [expectedOutput, setExpectedOutput] = useState('');
  const [actualOutput, setActualOutput] = useState('');
  const [debuggingDepth, setDebuggingDepth] = useState('intermediate');

  const languages = ['Python', 'JavaScript', 'Java', 'C++', 'C', 'SQL', 'Other'];
  const errorTypes = [
    'Compile-time error',
    'Runtime error',
    'Logical error',
    'Time limit exceeded',
    'Memory limit exceeded',
    'Wrong output',
    'No error but not working'
  ];
  const depths = ['Beginner', 'Intermediate', 'Advanced'];

  const handleSubmit = () => {
    onSubmit({
      type: 'code',
      language,
      code,
      errorType,
      errorMessage,
      expectedOutput,
      actualOutput,
      debuggingDepth
    });
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      {/* Programming Language */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
          Programming Language
        </label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'border-color 0.3s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#ddd'}
        >
          {languages.map((lang) => (
            <option key={lang} value={lang.toLowerCase()}>{lang}</option>
          ))}
        </select>
      </div>

      {/* Code Input */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
          Your Code
        </label>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here..."
          style={{
            width: '100%',
            minHeight: '300px',
            padding: '15px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            fontFamily: 'monospace',
            fontSize: '13px',
            resize: 'vertical',
            transition: 'border-color 0.3s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#ddd'}
        />
      </div>

      {/* Error Type */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
          Error Type
        </label>
        <select
          value={errorType}
          onChange={(e) => setErrorType(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            fontSize: '14px',
            cursor: 'pointer'
          }}
        >
          {errorTypes.map((type) => (
            <option key={type} value={type.toLowerCase()}>{type}</option>
          ))}
        </select>
      </div>

      {/* Error Message */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
          Error Message (Optional)
        </label>
        <textarea
          value={errorMessage}
          onChange={(e) => setErrorMessage(e.target.value)}
          placeholder="Paste the error message if available..."
          style={{
            width: '100%',
            minHeight: '100px',
            padding: '12px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            fontFamily: 'monospace',
            fontSize: '13px',
            resize: 'vertical'
          }}
        />
      </div>

      {/* Expected vs Actual Output */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '25px' }}>
        <div>
          <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
            Expected Output (Optional)
          </label>
          <textarea
            value={expectedOutput}
            onChange={(e) => setExpectedOutput(e.target.value)}
            placeholder="What you expected..."
            style={{
              width: '100%',
              minHeight: '120px',
              padding: '12px',
              border: '2px solid #ddd',
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '13px'
            }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
            Actual Output (Optional)
          </label>
          <textarea
            value={actualOutput}
            onChange={(e) => setActualOutput(e.target.value)}
            placeholder="What you got..."
            style={{
              width: '100%',
              minHeight: '120px',
              padding: '12px',
              border: '2px solid #ddd',
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '13px'
            }}
          />
        </div>
      </div>

      {/* Debugging Depth */}
      <div style={{ marginBottom: '30px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '15px', color: '#333' }}>
          Explanation Depth
        </label>
        <div style={{ display: 'flex', gap: '15px' }}>
          {depths.map((depth) => (
            <button
              key={depth}
              onClick={() => setDebuggingDepth(depth.toLowerCase())}
              style={{
                padding: '12px 24px',
                backgroundColor: debuggingDepth === depth.toLowerCase() ? '#667eea' : '#f0f0f0',
                color: debuggingDepth === depth.toLowerCase() ? 'white' : '#333',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                if (debuggingDepth !== depth.toLowerCase()) {
                  e.target.style.backgroundColor = '#e0e0e0';
                }
              }}
              onMouseLeave={(e) => {
                if (debuggingDepth !== depth.toLowerCase()) {
                  e.target.style.backgroundColor = '#f0f0f0';
                }
              }}
            >
              {depth}
            </button>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={!code.trim()}
        style={{
          width: '100%',
          padding: '15px',
          background: code.trim() ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#ccc',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: '700',
          cursor: code.trim() ? 'pointer' : 'not-allowed',
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => {
          if (code.trim()) {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
          }
        }}
        onMouseLeave={(e) => {
          if (code.trim()) {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }
        }}
      >
        🔍 Debug My Code
      </button>
    </div>
  );
}
