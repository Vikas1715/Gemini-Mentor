import { useEffect, useRef } from 'react';

export default function InterviewChat({ transcript }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcript]);

  return (
    <div style={{
      height: '72vh',
      overflowY: 'auto',
      padding: 24,
      backgroundColor: 'var(--bg-card)',
      borderRadius: 'var(--radius)',
      border: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
    }}>
      {transcript.length === 0 && (
        <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: 60, fontSize: 14 }}>
          The interview transcript will appear here once the session begins.
        </div>
      )}
      {transcript.map((item, idx) => {
        const isInterviewer = item.speaker === 'AI';
        return (
          <div key={idx} style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: isInterviewer ? 'flex-start' : 'flex-end',
          }}>
            <div style={{
              fontSize: 11,
              color: 'var(--text-muted)',
              marginBottom: 4,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}>
              <span style={{ fontWeight: 600, color: isInterviewer ? 'var(--accent)' : 'var(--success)' }}>
                {isInterviewer ? 'Interviewer' : 'You'}
              </span>
              <span>{item.time}</span>
            </div>
            <div style={{
              maxWidth: '80%',
              padding: '14px 18px',
              borderRadius: isInterviewer ? '2px 14px 14px 14px' : '14px 2px 14px 14px',
              backgroundColor: isInterviewer ? 'var(--bg-elevated)' : 'var(--accent-soft)',
              border: `1px solid ${isInterviewer ? 'var(--border-color)' : 'rgba(59,130,246,0.2)'}`,
              color: 'var(--text-primary)',
              fontSize: 14,
              lineHeight: 1.6,
              whiteSpace: 'pre-wrap',
            }}>
              {item.text}
            </div>
          </div>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}
