import { useState } from 'react';
import ProblemTypeSelector from '../components/debugger/ProblemTypeSelector';
import CodeDebugMode from '../components/debugger/CodeDebugMode';
import MathProblemMode from '../components/debugger/MathProblemMode';
import LogicProblemMode from '../components/debugger/LogicProblemMode';
import MixedMode from '../components/debugger/MixedMode';
import SmartAddOns from '../components/debugger/SmartAddOns';
import AIResponseDisplay from '../components/debugger/AIResponseDisplay';
import { askGeminiJSON } from '../services/gemini';

export default function ThinkingDebugger() {
  const [problemType, setProblemType] = useState(null);
  const [smartAddOns, setSmartAddOns] = useState({});
  const [aiResponse, setAiResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleProblemTypeSelect = (type) => {
    setProblemType(type);
    setAiResponse(null);
    setError(null);
  };

  function buildDebugPrompt(problemData, addOns) {
    let prompt = `You are an expert debugging assistant. Analyze the following problem and respond ONLY with valid JSON (no markdown, no extra text) matching this exact structure:
{
  "understanding": "string - A clear restatement of what the user is trying to do and what went wrong",
  "analysis": ["string array - 3-5 key observations about the problem"],
  "mistake": "string - The specific mistake or root cause identified",
  "solution": "string - The corrected code or solution",
  "explanation": ["string array - 4-6 step-by-step explanation points"],
  "tips": ["string array - 3-5 practical tips and best practices"]
}

`;
    if (problemData.type === 'code') {
      prompt += `PROBLEM TYPE: Code Debugging
Language: ${problemData.language}
Error Type: ${problemData.errorType}
Debugging Depth: ${problemData.debuggingDepth}
${problemData.errorMessage ? `Error Message: ${problemData.errorMessage}` : ''}
${problemData.expectedOutput ? `Expected Output: ${problemData.expectedOutput}` : ''}
${problemData.actualOutput ? `Actual Output: ${problemData.actualOutput}` : ''}

CODE:
\`\`\`${problemData.language}
${problemData.code}
\`\`\``;
    } else if (problemData.type === 'math') {
      prompt += `PROBLEM TYPE: Mathematical Problem
Category: ${problemData.category}
Difficulty: ${problemData.difficulty}
Preferred Reasoning Style: ${problemData.reasoningStyle}

PROBLEM: ${problemData.problem}
${problemData.yourAnswer ? `USER'S ANSWER/APPROACH: ${problemData.yourAnswer}` : ''}`;
    } else if (problemData.type === 'logic') {
      prompt += `PROBLEM TYPE: Logical / Reasoning Problem
Reasoning Type: ${problemData.reasoningType}
Thinking Level: ${problemData.thinkingLevel}
Preferred Method: ${problemData.preferredMethod}

PROBLEM: ${problemData.problemStatement}
${problemData.yourLogic ? `USER'S LOGIC/ANSWER: ${problemData.yourLogic}` : ''}`;
    } else if (problemData.type === 'mixed') {
      prompt += `PROBLEM TYPE: Mixed Mode (Code + Logic)
Problem Category: ${problemData.problemType}
Language: ${problemData.language}
Complexity: ${problemData.complexity}
Explanation Focus: ${problemData.explainationStyle}

PROBLEM STATEMENT: ${problemData.problemStatement}
${problemData.yourCode ? `USER'S CODE:\n\`\`\`${problemData.language}\n${problemData.yourCode}\n\`\`\`` : ''}
${problemData.testCases ? `TEST CASES: ${problemData.testCases}` : ''}`;
    }

    // Apply smart add-ons
    const activeAddOns = Object.entries(addOns).filter(([, v]) => v).map(([k]) => k);
    if (activeAddOns.length > 0) {
      prompt += `\n\nADDITIONAL INSTRUCTIONS based on selected add-ons:\n`;
      if (addOns["Explain Like I'm 5"]) prompt += '- Explain everything in very simple, everyday language as if explaining to a beginner.\n';
      if (addOns['Interview Perspective']) prompt += '- Frame the explanation as if the user will present this in a technical interview.\n';
      if (addOns['Show Only Mistake']) prompt += '- Focus primarily on the mistake and the fix. Keep other sections brief.\n';
      if (addOns['Include Code Comments']) prompt += '- Add detailed inline comments in any code you provide.\n';
    }

    return prompt;
  }

  const handleProblemSubmit = async (problemData) => {
    setLoading(true);
    setError(null);
    try {
      const prompt = buildDebugPrompt(problemData, smartAddOns);
      const result = await askGeminiJSON(prompt);
      result.smartAddOns = smartAddOns;
      setAiResponse(result);
    } catch (err) {
      console.error('Gemini API error:', err);
      setError(err.message || 'Failed to get AI response. Please try again.');
    } finally {
      setLoading(false);
    }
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

        {/* Error Display */}
        {error && !loading && (
          <div style={{
            maxWidth: '800px',
            margin: '20px auto',
            padding: '20px',
            backgroundColor: '#fff5f5',
            border: '2px solid #fed7d7',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <p style={{ color: '#c53030', fontWeight: '600', margin: '0 0 12px 0' }}>
              Something went wrong
            </p>
            <p style={{ color: '#742a2a', margin: '0 0 16px 0', fontSize: '14px' }}>{error}</p>
            <button
              onClick={() => { setError(null); setProblemType(null); }}
              style={{
                padding: '10px 20px',
                backgroundColor: '#c53030',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              Try Again
            </button>
          </div>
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
