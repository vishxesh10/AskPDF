import { useState } from 'react';

export function ChatInput({ onSend, loading }) {
  const [question, setQuestion] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!question.trim() || loading) return;
    onSend(question);
    setQuestion('');
  };

  return (
    <form onSubmit={handleSubmit} className="input-form">
      <input
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask a question about the uploaded PDF..."
        className="chat-input"
        disabled={loading}
      />
      <button type="submit" disabled={loading || !question.trim()} className="send-btn">
        Send
      </button>
    </form>
  );
}
