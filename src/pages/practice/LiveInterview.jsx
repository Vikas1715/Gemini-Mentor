import { useEffect, useState, useRef, useCallback } from 'react';
import InterviewChat from '../../components/practice/InterviewChat';
import CurrentQuestionPanel from '../../components/practice/CurrentQuestionPanel';
import { nowTimestamp, createInterviewSession, generateQuestionFallback } from '../../utils/practiceUtils';

export default function LiveInterview({ config, onComplete }) {
  const [transcript, setTranscript] = useState([]);
  const [step, setStep] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(`${config.duration}:00`);
  const [secondsLeft, setSecondsLeft] = useState(config.duration * 60);
  const [aiThinking, setAiThinking] = useState(false);
  const timerRef = useRef(null);
  const sessionRef = useRef(null);
  const transcriptRef = useRef([]);
  const finishedRef = useRef(false);

  useEffect(() => { transcriptRef.current = transcript; }, [transcript]);

  const handleFinish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearInterval(timerRef.current);
    onComplete({ transcript: transcriptRef.current, config });
  }, [config, onComplete]);

  useEffect(() => {
    sessionRef.current = createInterviewSession(config);

    async function initInterview() {
      setAiThinking(true);
      try {
        const firstQ = await sessionRef.current.getFirstQuestion();
        setCurrentQuestion(firstQ);
        setTranscript([{ speaker: 'AI', text: firstQ, time: nowTimestamp() }]);
      } catch (err) {
        console.error('Fallback to heuristic question:', err);
        const fallbackQ = generateQuestionFallback(0, config);
        setCurrentQuestion(fallbackQ);
        setTranscript([{ speaker: 'AI', text: fallbackQ, time: nowTimestamp() }]);
      }
      setAiThinking(false);
      setStep(0);
    }

    initInterview();

    setSecondsLeft(config.duration * 60);
    timerRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) { clearInterval(timerRef.current); handleFinish(); return 0; }
        return s - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    const m = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
    const s = (secondsLeft % 60).toString().padStart(2, '0');
    setTimeLeft(`${m}:${s}`);
  }, [secondsLeft]);

  const pushTranscript = (speaker, text) => {
    setTranscript((prev) => [...prev, { speaker, text, time: nowTimestamp() }]);
  };

  const handleSubmit = async (action) => {
    const skipped = action === 'skip';
    const userAnswer = answer.trim();

    if (action === 'submit' && userAnswer) {
      pushTranscript('You', userAnswer);
    } else if (skipped) {
      pushTranscript('You', '(skipped)');
    }
    setAnswer('');

    const nextStep = step + 1;
    setStep(nextStep);

    if (nextStep >= 9) {
      setTimeout(() => handleFinish(), 300);
      return;
    }

    setAiThinking(true);
    try {
      const nextQ = await sessionRef.current.getNextQuestion(skipped ? '' : userAnswer, nextStep, skipped);
      pushTranscript('AI', nextQ);
      setCurrentQuestion(nextQ);
    } catch (err) {
      console.error('Fallback to heuristic question:', err);
      const fallbackQ = generateQuestionFallback(nextStep, config);
      pushTranscript('AI', fallbackQ);
      setCurrentQuestion(fallbackQ);
    }
    setAiThinking(false);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      {/* Top bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px',
        borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--danger)', animation: 'pulse-glow 1.5s infinite' }} />
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Live Interview</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{config.role} / {config.type}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>Q {step + 1} / 9</span>
          <button
            onClick={handleFinish}
            style={{
              padding: '8px 16px', backgroundColor: 'var(--danger-soft)', color: 'var(--danger)',
              border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--radius-sm)', cursor: 'pointer',
              fontWeight: 600, fontSize: 12,
            }}
          >End Interview</button>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '20px auto', padding: '0 20px', display: 'grid', gridTemplateColumns: '1fr 420px', gap: 20 }}>
        <InterviewChat transcript={transcript} />
        <CurrentQuestionPanel
          question={currentQuestion}
          answer={answer}
          setAnswer={setAnswer}
          onSubmit={handleSubmit}
          timeLeft={timeLeft}
          aiThinking={aiThinking}
        />
      </div>
    </div>
  );
}
