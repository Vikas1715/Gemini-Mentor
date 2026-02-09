import { useState } from 'react';

export default function MathProblemMode({ onSubmit }) {
  const [category, setCategory] = useState('algebra');
  const [problem, setProblem] = useState('');
  const [yourAnswer, setYourAnswer] = useState('');
  const [difficulty, setDifficulty] = useState('medium');
  const [reasoningStyle, setReasoningStyle] = useState('step-by-step');

  const categories = [
    'Algebra',
    'Geometry',
    'Calculus',
    'Statistics',
    'Number Theory',
    'Linear Algebra',
    'Probability',
    'Other'
  ];
  
  const difficulties = ['Easy', 'Medium', 'Hard', 'Expert'];
  
  const reasoningStyles = [
    'Step-by-step explanation',
    'Formula-based approach',
    'Visual/graphical method',
    'Conceptual understanding',
    'Multiple approaches'
  ];

  const handleSubmit = () => {
    onSubmit({
      type: 'math',
      category,
      problem,
      yourAnswer,
      difficulty,
      reasoningStyle
    });
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      {/* Category */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
          Problem Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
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
          {categories.map((cat) => (
            <option key={cat} value={cat.toLowerCase()}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Problem Statement */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
          Problem Statement
        </label>
        <textarea
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          placeholder="Type or paste the math problem here..."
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

      {/* Your Answer */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
          Your Answer / Approach
        </label>
        <textarea
          value={yourAnswer}
          onChange={(e) => setYourAnswer(e.target.value)}
          placeholder="Write your solution, answer, or the approach you tried..."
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

      {/* Difficulty Level */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '12px', color: '#333' }}>
          Difficulty Level
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          {difficulties.map((diff) => (
            <button
              key={diff}
              onClick={() => setDifficulty(diff.toLowerCase())}
              style={{
                padding: '12px',
                backgroundColor: difficulty === diff.toLowerCase() ? '#667eea' : '#f0f0f0',
                color: difficulty === diff.toLowerCase() ? 'white' : '#333',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                if (difficulty !== diff.toLowerCase()) {
                  e.target.style.backgroundColor = '#e0e0e0';
                }
              }}
              onMouseLeave={(e) => {
                if (difficulty !== diff.toLowerCase()) {
                  e.target.style.backgroundColor = '#f0f0f0';
                }
              }}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Reasoning Style */}
      <div style={{ marginBottom: '30px' }}>
        <label style={{ display: 'block', fontWeight: '700', marginBottom: '12px', color: '#333' }}>
          How should I explain?
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {reasoningStyles.map((style) => (
            <label
              key={style}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px',
                border: reasoningStyle === style ? '2px solid #667eea' : '2px solid #ddd',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                backgroundColor: reasoningStyle === style ? '#f0f3ff' : '#fff'
              }}
              onMouseEnter={(e) => {
                if (reasoningStyle !== style) {
                  e.currentTarget.style.borderColor = '#ccc';
                }
              }}
              onMouseLeave={(e) => {
                if (reasoningStyle !== style) {
                  e.currentTarget.style.borderColor = '#ddd';
                }
              }}
            >
              <input
                type="radio"
                name="reasoning"
                value={style}
                checked={reasoningStyle === style}
                onChange={(e) => setReasoningStyle(e.target.value)}
                style={{ marginRight: '12px', cursor: 'pointer' }}
              />
              <span style={{ fontWeight: '500', color: '#333' }}>{style}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={!problem.trim()}
        style={{
          width: '100%',
          padding: '15px',
          background: problem.trim() ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#ccc',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: '700',
          cursor: problem.trim() ? 'pointer' : 'not-allowed',
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => {
          if (problem.trim()) {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
          }
        }}
        onMouseLeave={(e) => {
          if (problem.trim()) {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }
        }}
      >
        ➗ Debug This Math Problem
      </button>
    </div>
  );
}
