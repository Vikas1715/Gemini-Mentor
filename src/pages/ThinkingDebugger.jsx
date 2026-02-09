import { useState } from 'react';
import Header from '../components/Header';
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
    let prompt = `You are an expert debugging assistant and mentor. Analyze the following problem thoroughly. Think step-by-step. Respond ONLY with valid JSON (no markdown, no extra text) matching this exact structure:
{
  "understanding": "string - A clear restatement of what the user is trying to do and what went wrong. Be specific about the exact issue.",
  "analysis": ["string array - 3-5 key observations about the problem, each one specific and insightful"],
  "mistake": "string - The specific mistake or root cause identified. Explain WHY this is wrong, not just WHAT is wrong.",
  "solution": "string - The corrected code or solution. For code: provide the full corrected version. For math/logic: provide the correct approach and answer.",
  "explanation": ["string array - 4-6 step-by-step explanation points that teach the user HOW to arrive at the solution"],
  "tips": ["string array - 3-5 practical tips, best practices, or related concepts the user should know"]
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
\`\`\`

IMPORTANT: In your solution field, provide the COMPLETE corrected code, not just the changed lines.`;
    } else if (problemData.type === 'math') {
      prompt += `PROBLEM TYPE: Mathematical Problem
Category: ${problemData.category}
Difficulty: ${problemData.difficulty}
Preferred Reasoning Style: ${problemData.reasoningStyle}

PROBLEM: ${problemData.problem}
${problemData.yourAnswer ? `USER'S ANSWER/APPROACH: ${problemData.yourAnswer}\n\nIMPORTANT: The user provided their own answer. Cross-check it. If it's wrong, explain exactly WHERE and WHY their reasoning failed. If it's correct, confirm and suggest optimizations.` : ''}`;
    } else if (problemData.type === 'logic') {
      prompt += `PROBLEM TYPE: Logical / Reasoning Problem
Reasoning Type: ${problemData.reasoningType}
Thinking Level: ${problemData.thinkingLevel}
Preferred Method: ${problemData.preferredMethod}

PROBLEM: ${problemData.problemStatement}
${problemData.yourLogic ? `USER'S LOGIC/ANSWER: ${problemData.yourLogic}\n\nIMPORTANT: The user provided their reasoning. Cross-check it step by step. Point out any logical fallacies or gaps in their reasoning.` : ''}`;
    } else if (problemData.type === 'mixed') {
      prompt += `PROBLEM TYPE: Mixed Mode (Code + Logic)
Problem Category: ${problemData.problemType}
Language: ${problemData.language}
Complexity: ${problemData.complexity}
Explanation Focus: ${problemData.explainationStyle}

PROBLEM STATEMENT: ${problemData.problemStatement}
${problemData.yourCode ? `USER'S CODE:\n\`\`\`${problemData.language}\n${problemData.yourCode}\n\`\`\`\n\nIMPORTANT: Cross-check the user's code against the problem. Identify logical AND implementation errors.` : ''}
${problemData.testCases ? `TEST CASES: ${problemData.testCases}` : ''}`;
    }

    const activeAddOns = Object.entries(addOns).filter(([, v]) => v).map(([k]) => k);
    if (activeAddOns.length > 0) {
      prompt += `\n\nADDITIONAL INSTRUCTIONS:\n`;
      if (addOns["Explain Like I'm 5"]) prompt += '- Use very simple, everyday language. No jargon.\n';
      if (addOns['Interview Perspective']) prompt += '- Frame everything as if the user will present this in a technical interview. Include follow-up questions an interviewer might ask.\n';
      if (addOns['Show Only Mistake']) prompt += '- Focus primarily on the mistake and the fix. Keep other sections brief.\n';
      if (addOns['Include Code Comments']) prompt += '- Add detailed inline comments in all code.\n';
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
      console.error('Analysis error:', err);
      setError(err.message || 'Failed to analyze. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      <Header />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
        {/* Page Header */}
        <div style={{ marginBottom: 36 }} className="animate-slide-up">
          <div style={{ display: 'inline-block', padding: '4px 12px', backgroundColor: 'var(--warning-soft)', borderRadius: 6, fontSize: 12, fontWeight: 600, color: 'var(--warning)', marginBottom: 14, border: '1px solid rgba(245,158,11,0.2)' }}>
            Support
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: '-0.02em' }}>
            Thinking Debugger
          </h1>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6, maxWidth: 600 }}>
            Submit your code, math problem, or logic puzzle. Get step-by-step analysis, root cause identification, and an optimized solution.
          </p>
        </div>

        {/* Problem Type Selection */}
        {!problemType && !aiResponse && !loading && (
          <ProblemTypeSelector onSelect={handleProblemTypeSelect} />
        )}

        {/* Problem Input Form */}
        {problemType && !aiResponse && !loading && (
          <>
            <button
              onClick={() => setProblemType(null)}
              style={{ marginBottom: 24, background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
              Change problem type
            </button>

            <SmartAddOns onAddOnsChange={setSmartAddOns} />

            {problemType === 'code' && <CodeDebugMode onSubmit={handleProblemSubmit} />}
            {problemType === 'math' && <MathProblemMode onSubmit={handleProblemSubmit} />}
            {problemType === 'logic' && <LogicProblemMode onSubmit={handleProblemSubmit} />}
            {problemType === 'mixed' && <MixedMode onSubmit={handleProblemSubmit} />}
          </>
        )}

        {/* Error */}
        {error && !loading && (
          <div style={{ maxWidth: 700, margin: '24px auto', padding: 24, backgroundColor: 'var(--danger-soft)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--radius)', textAlign: 'center' }}>
            <p style={{ color: 'var(--danger)', fontWeight: 600, margin: '0 0 8px' }}>Something went wrong</p>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, margin: '0 0 16px' }}>{error}</p>
            <button onClick={() => { setError(null); setProblemType(null); }} style={{ padding: '10px 20px', backgroundColor: 'var(--danger)', color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontWeight: 600 }}>
              Try Again
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && <AIResponseDisplay loading={true} />}

        {/* Response */}
        {aiResponse && (
          <>
            <AIResponseDisplay response={aiResponse} loading={false} onNewProblem={() => { setAiResponse(null); setProblemType(null); }} />
            <div style={{ textAlign: 'center', marginTop: 32 }}>
              <button
                onClick={() => { setAiResponse(null); setProblemType(null); }}
                style={{ padding: '14px 28px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}
              >
                Debug Another Problem
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
