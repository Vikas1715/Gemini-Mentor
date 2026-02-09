export default function ReasoningView() {
  const steps = [
    'Step 1: Parse the problem',
    'Step 2: Plan the solution',
    'Step 3: Execute the code',
    'Step 4: Verify the output'
  ];

  return (
    <div style={{
      marginTop: '20px',
      padding: '15px',
      backgroundColor: '#f5f5f5',
      border: '1px solid #ddd',
      borderRadius: '5px'
    }}>
      <h4>🔍 Reasoning Steps</h4>
      <ol>
        {steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>
      <p><em>Your reasoning will appear here...</em></p>
    </div>
  );
}
