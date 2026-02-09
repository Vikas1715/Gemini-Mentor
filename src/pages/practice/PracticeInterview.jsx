import { useState } from 'react';
import PreInterviewSetup from './PreInterviewSetup';
import LiveInterview from './LiveInterview';
import InterviewCompletion from './InterviewCompletion';

export default function PracticeInterview() {
  const [stage, setStage] = useState('setup'); // setup | live | complete
  const [config, setConfig] = useState(null);
  const [result, setResult] = useState(null);

  const handleStart = (cfg) => {
    setConfig(cfg);
    setStage('live');
  };

  const handleComplete = (res) => {
    setResult(res);
    setStage('complete');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f6f8ff' }}>
      {stage === 'setup' && <PreInterviewSetup onStart={handleStart} />}
      {stage === 'live' && <LiveInterview config={config} onComplete={handleComplete} />}
      {stage === 'complete' && <InterviewCompletion result={result} onRestart={() => { setStage('setup'); setConfig(null); setResult(null); }} />}
    </div>
  );
}
