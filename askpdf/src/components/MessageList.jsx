import { useEffect, useRef } from "react";

export function MessageList({ messages, loading }) {
  const messagesEndRef = useRef(null);

  // Jab bhi 'messages' ya 'loading' change hoga, yeh auto-scroll karega
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="chat-window">
      {messages.map((m, index) => (
        <div key={index} className={`message-row ${m.sender}`}>
          <div className={`message-bubble ${m.sender}`}>
            <span className="sender-tag">{m.sender === 'user' ? 'You' : 'AI'}</span>
            <p className="message-text">{m.text}</p>
          </div>
        </div>
      ))}
      {loading && (
        <div className="message-row ai">
          <div className="message-bubble ai typing">
            <span className="sender-tag">AI</span>
            <p className="message-text">Thinking...</p>
          </div>
        </div>
      )}
      {/* Invisible anchor jahan scroll hoga */}
      <div ref={messagesEndRef} />
    </div>
  );
}
