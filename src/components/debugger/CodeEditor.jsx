import { useState } from 'react';

export default function CodeEditor() {
  const [code, setCode] = useState('// Write your code here\nconsole.log("Hello World");');

  return (
    <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
      <h4>📋 Code Editor</h4>
      <textarea
        rows="10"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        style={{
          width: '100%',
          fontFamily: 'monospace',
          fontSize: '14px',
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '5px'
        }}
      />
    </div>
  );
}
