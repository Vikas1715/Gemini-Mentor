import { useState } from 'react';
import ProblemTypeSelector from '../components/debugger/ProblemTypeSelector';
import CodeDebugMode from '../components/debugger/CodeDebugMode';
import MathProblemMode from '../components/debugger/MathProblemMode';
import LogicProblemMode from '../components/debugger/LogicProblemMode';
import MixedMode from '../components/debugger/MixedMode';
import SmartAddOns from '../components/debugger/SmartAddOns';
import AIResponseDisplay from '../components/debugger/AIResponseDisplay';

export default function ThinkingDebugger() {
  const [problemType, setProblemType] = useState(null);
  const [smartAddOns, setSmartAddOns] = useState({});
  const [aiResponse, setAiResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleProblemTypeSelect = (type) => {
    setProblemType(type);
    setAiResponse(null); // Reset response when changing problem type
  };

  const handleProblemSubmit = async (problemData) => {
    setLoading(true);

    // Simulate API call to AI backend
    // In production, this would call your backend API with the master prompt
    setTimeout(() => {
      // Mock response structure - replace with actual API call
      const mockResponse = {
        understanding: `I need to analyze a ${problemData.type} problem. Here's what I understand about your issue...`,
        analysis: [
          'Key observation 1: The problem involves X',
          'Key observation 2: You\'ve attempted Y',
          'Key observation 3: The issue stems from Z'
        ],
        mistake: `The main issue is that your approach doesn\'t account for edge cases. Specifically, when the input is ${problemData.type === 'code' ? 'empty or null' : 'undefined or zero'}, the logic fails.`,
        solution: problemData.type === 'code' 
          ? `function solution(input) {
  // Add null/empty check
  if (!input || input.length === 0) return [];
  
  // Your corrected logic here
  return processedResult;
}`
          : `The correct approach is to use the proper formula/method:
- Step 1: Identify the pattern
- Step 2: Apply the formula correctly
- Step 3: Verify with test cases`,
        explanation: [
          '1. First, we validate the input to prevent null errors',
          '2. Then we apply the core logic',
          '3. Finally, we return the properly formatted result',
          `4. This works because it handles ${problemData.type === 'code' ? 'all data types' : 'all cases'}`
        ],
        tips: [
          '💡 Always validate inputs before processing',
          '💡 Test edge cases: empty, null, minimum values',
          '💡 Consider time and space complexity',
          '💡 Add comments for future reference'
        ],
        smartAddOns: smartAddOns
      };

      setAiResponse(mockResponse);
      setLoading(false);
    }, 2000);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fff' }}>
      {/* Header Section */}
      <div
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '40px 20px',
          textAlign: 'center'
        }}
      >
        <h1 style={{ margin: '0 0 10px 0', fontSize: '28px' }}>
          🧠 Thinking Debugger
        </h1>
        <p style={{ margin: '0', fontSize: '16px', opacity: 0.95, maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
          Get AI-powered debugging help with step-by-step analysis. Choose your problem type and let's find the mistake!
        </p>
      </div>

      {/* Main Content */}
      <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Problem Type Selection */}
        {!problemType && !aiResponse && (
          <>
            <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>
              What would you like to debug?
            </h2>
            <ProblemTypeSelector onSelect={handleProblemTypeSelect} />
          </>
        )}

        {/* Problem Input Form */}
        {problemType && !aiResponse && (
          <>
            <button
              onClick={() => setProblemType(null)}
              style={{
                marginBottom: '30px',
                padding: '10px 20px',
                backgroundColor: '#f0f0f0',
                border: '2px solid #ddd',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                color: '#333',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#e0e0e0';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#f0f0f0';
              }}
            >
              ← Change Problem Type
            </button>

            {/* Smart Add-Ons */}
            <SmartAddOns onAddOnsChange={setSmartAddOns} />

            {/* Problem Input Components */}
            {problemType === '🧠 Code Debugging' && (
              <CodeDebugMode onSubmit={handleProblemSubmit} />
            )}
            {problemType === '➗ Mathematical' && (
              <MathProblemMode onSubmit={handleProblemSubmit} />
            )}
            {problemType === '🧩 Logical/Reasoning' && (
              <LogicProblemMode onSubmit={handleProblemSubmit} />
            )}
            {problemType === '🔀 Mixed Mode' && (
              <MixedMode onSubmit={handleProblemSubmit} />
            )}
          </>
        )}

        {/* AI Response Display */}
        {aiResponse && (
          <>
            <AIResponseDisplay
              response={aiResponse}
              loading={loading}
              onNewProblem={() => {
                setAiResponse(null);
                setProblemType(null);
              }}
            />

            {/* Option to try another problem */}
            <div style={{ marginTop: '40px', textAlign: 'center' }}>
              <button
                onClick={() => {
                  setAiResponse(null);
                  setProblemType(null);
                }}
                style={{
                  padding: '14px 30px',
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
                🔄 Try Another Problem
              </button>
            </div>
          </>
        )}

        {/* Loading State */}
        {loading && (
          <AIResponseDisplay loading={true} />
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: '60px',
          padding: '30px 20px',
          backgroundColor: '#f8f9fa',
          borderTop: '2px solid #eee',
          textAlign: 'center'
        }}
      >
        <h3 style={{ color: '#667eea', margin: '0 0 15px 0' }}>📚 How the Thinking Debugger Works</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          {[
            { num: '1', text: 'Understand your problem' },
            { num: '2', text: 'Analyze patterns & logic' },
            { num: '3', text: 'Identify the mistake' },
            { num: '4', text: 'Provide the fix' },
            { num: '5', text: 'Explain thoroughly' }
          ].map((step) => (
            <div
              key={step.num}
              style={{
                padding: '20px',
                backgroundColor: 'white',
                borderRadius: '10px',
                border: '2px solid #ddd'
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: '#667eea',
                  color: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '18px',
                  margin: '0 auto 10px'
                }}
              >
                {step.num}
              </div>
              <p style={{ margin: '0', color: '#666', fontWeight: '600' }}>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
