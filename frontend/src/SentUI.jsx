import React, { useState } from 'react';

export default function SentUI() {
  const [textInputValue, setTextInputValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleInputChange(event) {
    setTextInputValue(event.target.value);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!textInputValue.trim()) {
      return;
    }
    setIsSubmitting(true);
    try {
      console.log('Submitted:', textInputValue);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#0b1220',
      padding: '24px',
      boxSizing: 'border-box'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '680px',
        background: '#0f172a',
        border: '1px solid #1e293b',
        borderRadius: '12px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.35)'
      }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #1e293b' }}>
          <h1 style={{ margin: 0, fontSize: '18px', color: '#e2e8f0' }}>Senttool</h1>
          <p style={{ margin: '6px 0 0', fontSize: '13px', color: '#94a3b8' }}>Enter text and press Analyze.</p>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '20px 24px' }}>
          <label htmlFor="text-input" style={{ display: 'block', fontSize: '13px', color: '#cbd5e1', marginBottom: '8px' }}>
            Text
          </label>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              id="text-input"
              type="text"
              value={textInputValue}
              onChange={handleInputChange}
              placeholder="Type something..."
              style={{
                flex: 1,
                height: '44px',
                padding: '0 12px',
                borderRadius: '10px',
                border: '1px solid #334155',
                outline: 'none',
                color: '#e2e8f0',
                background: '#0b1220',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.02)'
              }}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                height: '44px',
                padding: '0 16px',
                borderRadius: '10px',
                border: '1px solid #0ea5e9',
                background: isSubmitting ? '#0369a1' : '#0284c7',
                color: 'white',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                transition: 'background 0.15s ease'
              }}
            >
              {isSubmitting ? 'Working…' : 'Analyze'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


