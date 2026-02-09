export default function CurrentQuestionPanel({ question, answer, setAnswer, onSubmit, timeLeft, aiThinking = false }) {
  const disabled = aiThinking;

  return (
    <div style={{ height: '72vh', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Current Question */}
      <div style={{
        backgroundColor: 'var(--bg-card)',
        padding: 20,
        borderRadius: 'var(--radius)',
        border: '1px solid var(--border-color)',
        flex: '0 0 auto',
      }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--accent)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Current Question
        </div>
        {aiThinking ? (
          <div style={{ fontSize: 15, color: 'var(--text-muted)', fontStyle: 'italic' }}>
            Interviewer is formulating the next question...
          </div>
        ) : (
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.5 }}>
            {question || 'Preparing interview...'}
          </div>
        )}
      </div>

      {/* Answer Area */}
      <div style={{
        flex: 1,
        backgroundColor: 'var(--bg-card)',
        padding: 18,
        borderRadius: 'var(--radius)',
        border: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <label style={{ fontWeight: 600, marginBottom: 10, fontSize: 13, color: 'var(--text-secondary)' }}>
          Your Response
        </label>
        <textarea
          placeholder="Type your answer here..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          disabled={aiThinking}
          style={{
            flex: 1,
            resize: 'none',
            opacity: aiThinking ? 0.5 : 1,
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              backgroundColor: 'var(--success)',
              animation: 'pulse-glow 2s ease-in-out infinite',
            }} />
            <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>{timeLeft}</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => onSubmit('skip')}
              disabled={disabled}
              style={{
                padding: '10px 16px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-secondary)',
                color: 'var(--text-secondary)',
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.5 : 1,
                fontWeight: 500,
                fontSize: 13,
              }}
            >Skip</button>
            <button
              onClick={() => onSubmit('submit')}
              disabled={disabled}
              style={{
                padding: '10px 20px',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                background: 'var(--accent)',
                color: '#fff',
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.5 : 1,
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              {aiThinking ? 'Processing...' : 'Submit Answer'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
