import { useState } from 'react';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function App() {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const characterCount = text.length;
  const maxChars = 4000;
  const isOverLimit = characterCount > maxChars;

  const handleTextChange = (e) => {
    setText(e.target.value);
    // Clear status when user starts typing
    if (status.message) {
      setStatus({ type: '', message: '' });
    }
  };

  const handleGenerate = async () => {
    // Validation
    if (!text.trim()) {
      setStatus({
        type: 'error',
        message: 'Please enter some text to convert to speech',
      });
      return;
    }

    if (isOverLimit) {
      setStatus({
        type: 'error',
        message: 'Text must be 4000 characters or less',
      });
      return;
    }

    setIsLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(`${API_URL}/api/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to generate speech');
      }

      // Get the audio blob
      const blob = await response.blob();

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `speech-${Date.now()}.mp3`;
      document.body.appendChild(a);
      a.click();

      // Cleanup
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      setStatus({
        type: 'success',
        message: 'Success! Your audio is downloading...',
      });
    } catch (error) {
      console.error('Error generating speech:', error);
      setStatus({
        type: 'error',
        message: error.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    // Ctrl/Cmd + Enter to generate
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      handleGenerate();
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">
          <span className="icon">🔊</span>
          Text-to-Speech Generator
        </h1>
        <p className="subtitle">Transform your words into natural speech</p>
      </header>

      <main className="main">
        <div className="container">
          <textarea
            className={`textarea ${isOverLimit ? 'error' : ''}`}
            placeholder="Paste or type your text here..."
            value={text}
            onChange={handleTextChange}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            aria-label="Enter text to convert to speech"
            autoFocus
          />

          <div className="character-counter">
            <span className={isOverLimit ? 'text-error' : ''}>
              {characterCount} / {maxChars} characters
            </span>
          </div>

          <button
            className="generate-button"
            onClick={handleGenerate}
            disabled={isLoading || !text.trim() || isOverLimit}
            aria-label="Generate speech from text"
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Generating...
              </>
            ) : (
              <>
                Generate Speech <span className="button-icon">🎤</span>
              </>
            )}
          </button>

          {status.message && (
            <div className={`status-message status-${status.type}`} role="status" aria-live="polite">
              <span className="status-icon">
                {status.type === 'success' ? '✓' : '✗'}
              </span>
              {status.message}
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        Made with OpenAI TTS API
      </footer>
    </div>
  );
}

export default App;
