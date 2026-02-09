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

  // Keep transcriptRef in sync for the timer callback
  useEffect(() => {
    transcriptRef.current = transcript;
  }, [transcript]);

  const handleFinish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearInterval(timerRef.current);
    onComplete({ transcript: transcriptRef.current, config });
  }, [config, onComplete]);

  useEffect(() => {
    // Create a Gemini-powered interview session
    sessionRef.current = createInterviewSession(config);

    async function initInterview() {
      setAiThinking(true);
      try {
        const firstQ = await sessionRef.current.getFirstQuestion();
        setCurrentQuestion(firstQ);
        setTranscript([{ speaker: 'AI', text: firstQ, time: nowTimestamp() }]);
      } catch (err) {
        console.error('Failed to get first question from Gemini, using fallback:', err);
        const fallbackQ = generateQuestionFallback(0, config);
        setCurrentQuestion(fallbackQ);
        setTranscript([{ speaker: 'AI', text: fallbackQ, time: nowTimestamp() }]);
      }
      setAiThinking(false);
      setStep(0);
    }

    initInterview();

    // Start countdown
    setSecondsLeft(config.duration * 60);
    timerRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timerRef.current);
          handleFinish();
          return 0;
        }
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

    // End interview after enough questions
    if (nextStep >= 9) {
      setTimeout(() => handleFinish(), 300);
      return;
    }

    // Get next question from Gemini
    setAiThinking(true);
    try {
      const nextQ = await sessionRef.current.getNextQuestion(
        skipped ? '' : userAnswer,
        nextStep,
        skipped
      );
      pushTranscript('AI', nextQ);
      setCurrentQuestion(nextQ);
    } catch (err) {
      console.error('Failed to get next question from Gemini, using fallback:', err);
      const fallbackQ = generateQuestionFallback(nextStep, config);
      pushTranscript('AI', fallbackQ);
      setCurrentQuestion(fallbackQ);
    }
    setAiThinking(false);
  };

  return (
    <div style={{ maxWidth: 1200, margin: '20px auto', display: 'grid', gridTemplateColumns: '1fr 420px', gap: 20 }}>
      <div>
        <InterviewChat transcript={transcript} />
      </div>

      <div>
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
