import { useState } from 'react';

export default function LogicProblemMode({ onSubmit }) {
  const [reasoningType, setReasoningType] = useState('inductive');
  const [problemStatement, setProblemStatement] = useState('');
  const [yourLogic, setYourLogic] = useState('');
  const [thinkingLevel, setThinkingLevel] = useState('critical');
  const [preferredMethod, setPreferredMethod] = useState('step-by-step');

  const reasoningTypes = [
    'Inductive (specific → general)',
    'Deductive (general → specific)',
    'Abductive (best explanation)',
    'Analogical (comparing similar cases)',
    'Pattern recognition',
    'Causal reasoning'
  ];

  const thinkingLevels = ['Surface', 'Critical', 'Deep', 'Meta-cognitive'];

  const methods = [
    { value: 'step-by-step', label: '📋 Step-by-step breakdown' },
    { value: 'visual', label: '🎨 Visual/diagram representation' },
    { value: 'assumptions', label: '🤔 List assumptions first' },
    { value: 'counter-examples', label: '❌ Counter-examples' },
    { value: 'pros-cons', label: '⚖️ Pros and cons analysis' },
    { value: 'tree-logic', label: '🌳 Decision tree logic' }
  ];

  const handleSubmit = () => {
    onSubmit({
      type: 'logic',
      reasoningType,
      problemStatement,
      yourLogic,
      thinkingLevel,
      preferredMethod
    });
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      {/* Reasoning Type */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '12px', color: '#333' }}>
          Type of Reasoning
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px' }}>
          {reasoningTypes.map((type) => (
            <button
              key={type}
              onClick={() => setReasoningType(type)}
              style={{
                padding: '12px',
                backgroundColor: reasoningType === type ? '#667eea' : '#f0f0f0',
                color: reasoningType === type ? 'white' : '#333',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '500',
                fontSize: '13px',
                transition: 'all 0.3s',
                textAlign: 'center'
              }}
              onMouseEnter={(e) => {
                if (reasoningType !== type) {
                  e.target.style.backgroundColor = '#e0e0e0';
                }
              }}
              onMouseLeave={(e) => {
                if (reasoningType !== type) {
                  e.target.style.backgroundColor = '#f0f0f0';
                }
              }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Problem Statement */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
          Problem or Scenario
        </label>
        <textarea
          value={problemStatement}
          onChange={(e) => setProblemStatement(e.target.value)}
          placeholder="Describe the logic problem, riddle, or reasoning scenario..."
          style={{
            width: '100%',
            minHeight: '150px',
            padding: '15px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            fontSize: '14px',
            resize: 'vertical',
            transition: 'border-color 0.3s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#ddd'}
        />
      </div>

      {/* Your Logic/Solution */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
          Your Logic / Answer
        </label>
        <textarea
          value={yourLogic}
          onChange={(e) => setYourLogic(e.target.value)}
          placeholder="Explain your reasoning, answer, or approach to solve this..."
          style={{
            width: '100%',
            minHeight: '150px',
            padding: '15px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            fontSize: '14px',
            resize: 'vertical',
            transition: 'border-color 0.3s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#ddd'}
        />
      </div>

      {/* Thinking Level */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '12px', color: '#333' }}>
          Level of Analysis
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          {thinkingLevels.map((level) => (
            <button
              key={level}
              onClick={() => setThinkingLevel(level.toLowerCase())}
              style={{
                padding: '12px',
                backgroundColor: thinkingLevel === level.toLowerCase() ? '#667eea' : '#f0f0f0',
                color: thinkingLevel === level.toLowerCase() ? 'white' : '#333',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                if (thinkingLevel !== level.toLowerCase()) {
                  e.target.style.backgroundColor = '#e0e0e0';
                }
              }}
              onMouseLeave={(e) => {
                if (thinkingLevel !== level.toLowerCase()) {
                  e.target.style.backgroundColor = '#f0f0f0';
                }
              }}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Preferred Method */}
      <div style={{ marginBottom: '30px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '12px', color: '#333' }}>
          Preferred Explanation Method
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {methods.map((method) => (
            <label
              key={method.value}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px',
                border: preferredMethod === method.value ? '2px solid #667eea' : '2px solid #ddd',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                backgroundColor: preferredMethod === method.value ? '#f0f3ff' : '#fff'
              }}
              onMouseEnter={(e) => {
                if (preferredMethod !== method.value) {
                  e.currentTarget.style.borderColor = '#ccc';
                }
              }}
              onMouseLeave={(e) => {
                if (preferredMethod !== method.value) {
                  e.currentTarget.style.borderColor = '#ddd';
                }
              }}
            >
              <input
                type="radio"
                name="method"
                value={method.value}
                checked={preferredMethod === method.value}
                onChange={(e) => setPreferredMethod(e.target.value)}
                style={{ marginRight: '12px', cursor: 'pointer' }}
              />
              <span style={{ fontWeight: '500', color: '#333' }}>{method.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={!problemStatement.trim()}
        style={{
          width: '100%',
          padding: '15px',
          background: problemStatement.trim() ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#ccc',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: '700',
          cursor: problemStatement.trim() ? 'pointer' : 'not-allowed',
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => {
          if (problemStatement.trim()) {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
          }
        }}
        onMouseLeave={(e) => {
          if (problemStatement.trim()) {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }
        }}
      >
        🧩 Analyze My Logic
      </button>
    </div>
  );
}
