import { useState } from 'react';

export default function MixedMode({ onSubmit }) {
  const [problemType, setProblemType] = useState('dsa');
  const [language, setLanguage] = useState('python');
  const [problemStatement, setProblemStatement] = useState('');
  const [yourCode, setYourCode] = useState('');
  const [testCases, setTestCases] = useState('');
  const [complexity, setComplexity] = useState('medium');
  const [explainationStyle, setExplainationStyle] = useState('both');

  const problemTypes = [
    'DSA (Data Structure & Algorithms)',
    'Competitive Programming',
    'System Design Logic',
    'Database Query Logic'
  ];

  const languages = ['Python', 'JavaScript', 'Java', 'C++', 'C', 'Go', 'Rust'];
  
  const complexities = ['Easy', 'Medium', 'Hard', 'Very Hard'];

  const styles = [
    { value: 'code', label: '👨‍💻 Focus on code optimization' },
    { value: 'logic', label: '🧠 Focus on algorithmic logic' },
    { value: 'both', label: '⚙️ Both code and logic equally' }
  ];

  const handleSubmit = () => {
    onSubmit({
      type: 'mixed',
      problemType,
      language,
      problemStatement,
      yourCode,
      testCases,
      complexity,
      explainationStyle
    });
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      {/* Problem Type */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '12px', color: '#333' }}>
          Problem Category
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {problemTypes.map((type) => (
            <button
              key={type}
              onClick={() => setProblemType(type.split(' ')[0].toLowerCase())}
              style={{
                padding: '12px',
                backgroundColor: problemType === type.split(' ')[0].toLowerCase() ? '#667eea' : '#f0f0f0',
                color: problemType === type.split(' ')[0].toLowerCase() ? 'white' : '#333',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '500',
                fontSize: '13px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                if (problemType !== type.split(' ')[0].toLowerCase()) {
                  e.target.style.backgroundColor = '#e0e0e0';
                }
              }}
              onMouseLeave={(e) => {
                if (problemType !== type.split(' ')[0].toLowerCase()) {
                  e.target.style.backgroundColor = '#f0f0f0';
                }
              }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Language Selection */}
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
            cursor: 'pointer'
          }}
        >
          {languages.map((lang) => (
            <option key={lang} value={lang.toLowerCase()}>{lang}</option>
          ))}
        </select>
      </div>

      {/* Problem Statement */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
          Problem Statement
        </label>
        <textarea
          value={problemStatement}
          onChange={(e) => setProblemStatement(e.target.value)}
          placeholder="Describe the problem, constraints, and requirements..."
          style={{
            width: '100%',
            minHeight: '150px',
            padding: '15px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            fontSize: '14px',
            resize: 'vertical',
            transition: 'border-color 0.3s',
            fontFamily: 'inherit'
          }}
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#ddd'}
        />
      </div>

      {/* Code Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '25px' }}>
        {/* Your Code */}
        <div>
          <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
            Your Code
          </label>
          <textarea
            value={yourCode}
            onChange={(e) => setYourCode(e.target.value)}
            placeholder="Paste your solution code here..."
            style={{
              width: '100%',
              minHeight: '200px',
              padding: '12px',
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

        {/* Test Cases */}
        <div>
          <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
            Test Cases / Expected Results (Optional)
          </label>
          <textarea
            value={testCases}
            onChange={(e) => setTestCases(e.target.value)}
            placeholder="Input: [1,2,3]&#10;Expected: 6&#10;Actual: 5&#10;...or describe failing cases"
            style={{
              width: '100%',
              minHeight: '200px',
              padding: '12px',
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
      </div>

      {/* Complexity Level */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '12px', color: '#333' }}>
          Problem Difficulty
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          {complexities.map((comp) => (
            <button
              key={comp}
              onClick={() => setComplexity(comp.toLowerCase())}
              style={{
                padding: '12px',
                backgroundColor: complexity === comp.toLowerCase() ? '#667eea' : '#f0f0f0',
                color: complexity === comp.toLowerCase() ? 'white' : '#333',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                if (complexity !== comp.toLowerCase()) {
                  e.target.style.backgroundColor = '#e0e0e0';
                }
              }}
              onMouseLeave={(e) => {
                if (complexity !== comp.toLowerCase()) {
                  e.target.style.backgroundColor = '#f0f0f0';
                }
              }}
            >
              {comp}
            </button>
          ))}
        </div>
      </div>

      {/* Explanation Style */}
      <div style={{ marginBottom: '30px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '12px', color: '#333' }}>
          What should I focus on?
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {styles.map((style) => (
            <label
              key={style.value}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px',
                border: explainationStyle === style.value ? '2px solid #667eea' : '2px solid #ddd',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                backgroundColor: explainationStyle === style.value ? '#f0f3ff' : '#fff'
              }}
              onMouseEnter={(e) => {
                if (explainationStyle !== style.value) {
                  e.currentTarget.style.borderColor = '#ccc';
                }
              }}
              onMouseLeave={(e) => {
                if (explainationStyle !== style.value) {
                  e.currentTarget.style.borderColor = '#ddd';
                }
              }}
            >
              <input
                type="radio"
                name="style"
                value={style.value}
                checked={explainationStyle === style.value}
                onChange={(e) => setExplainationStyle(e.target.value)}
                style={{ marginRight: '12px', cursor: 'pointer' }}
              />
              <span style={{ fontWeight: '500', color: '#333' }}>{style.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={!problemStatement.trim() || !yourCode.trim()}
        style={{
          width: '100%',
          padding: '15px',
          background: (problemStatement.trim() && yourCode.trim()) ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#ccc',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: '700',
          cursor: (problemStatement.trim() && yourCode.trim()) ? 'pointer' : 'not-allowed',
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => {
          if (problemStatement.trim() && yourCode.trim()) {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
          }
        }}
        onMouseLeave={(e) => {
          if (problemStatement.trim() && yourCode.trim()) {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }
        }}
      >
        🔀 Debug Mixed Mode Problem
      </button>
    </div>
  );
}
