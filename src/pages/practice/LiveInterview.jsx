import { useEffect, useState, useRef } from 'react';
import InterviewChat from '../../components/practice/InterviewChat';
import CurrentQuestionPanel from '../../components/practice/CurrentQuestionPanel';
import { nowTimestamp, generateQuestion } from '../../utils/practiceUtils';

export default function LiveInterview({ config, onComplete }) {
  const [transcript, setTranscript] = useState([]);
  const [step, setStep] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(`${config.duration}:00`);
  const [secondsLeft, setSecondsLeft] = useState(config.duration * 60);
  const timerRef = useRef(null);

  useEffect(()=>{
    // initialize first question
    const q = generateQuestion(0, config);
    setCurrentQuestion(q);
    setTranscript([{ speaker: 'AI', text: q, time: nowTimestamp() }]);
    setStep(0);

    // start countdown
    setSecondsLeft(config.duration * 60);
    timerRef.current = setInterval(()=>{
      setSecondsLeft(s => {
        if (s <= 1) {
          clearInterval(timerRef.current);
          // finish
          handleFinish();
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return ()=> clearInterval(timerRef.current);
  }, []);

  useEffect(()=>{
    const m = Math.floor(secondsLeft/60).toString().padStart(2,'0');
    const s = (secondsLeft%60).toString().padStart(2,'0');
    setTimeLeft(`${m}:${s}`);
  }, [secondsLeft]);

  const pushTranscript = (speaker, text) => {
    setTranscript(prev => [...prev, { speaker, text, time: nowTimestamp() }]);
  };

  const handleSubmit = (action) => {
    if (action === 'submit') {
      // save user answer
      if (answer.trim()) pushTranscript('You', answer.trim());
      setAnswer('');
    } else if (action === 'skip') {
      pushTranscript('You', '(skipped)');
    }

    // generate next question
    const nextStep = step + 1;
    setStep(nextStep);
    const q = generateQuestion(nextStep, config);
    pushTranscript('AI', q);
    setCurrentQuestion(q);

    // small adaptive behavior: if step is deep, insert probing follow-up
    if (nextStep === 3) {
      const follow = `Can you show a brief example or pseudo-code that illustrates your approach?`;
      setTimeout(()=> pushTranscript('AI', follow), 800);
    }

    // Stop when final question answered (heuristic)
    if (nextStep >= 9) {
      // end interview after short delay
      setTimeout(()=> handleFinish(), 500);
    }
  };

  const handleFinish = () => {
    clearInterval(timerRef.current);
    // call onComplete with transcript and config
    onComplete({ transcript, config });
  };

  return (
    <div style={{ maxWidth: 1200, margin: '20px auto', display: 'grid', gridTemplateColumns: '1fr 420px', gap: 20 }}>
      <div>
        <InterviewChat transcript={transcript} />
      </div>

      <div>
        <CurrentQuestionPanel question={currentQuestion} answer={answer} setAnswer={setAnswer} onSubmit={handleSubmit} timeLeft={timeLeft} />
      </div>
    </div>
  );
}
