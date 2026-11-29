import { useState } from 'react';
import { Header } from './components/Header';
import { MessageList } from './components/MessageList';
import { ChatInput } from './components/ChatInput';
import { API_BASE_URL } from './config';
import './App.css';

export default function App() {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! Upload a PDF to start asking questions about your documents.' }
  ]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [uploading, setUploading] = useState(false);

  // 1. PDF Upload Handler
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setStatus(`Uploading ${file.name}...`);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      setStatus(data.message);
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: `Document "${file.name}" has been processed and indexed. You can now ask questions about it.` }
      ]);
    } catch {
      setStatus('Failed to upload. Check backend connection.');
    } finally {
      setUploading(false);
    }
  };

  // 2. Ask Question Handler
  const handleSendQuestion = async (userText) => {
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/ask?question=${encodeURIComponent(userText)}`);
      const data = await res.json();
      setMessages((prev) => [...prev, { sender: 'ai', text: data.answer }]);
    } catch {
      setMessages((prev) => [...prev, { sender: 'ai', text: 'Could not connect to backend server.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {/* 1. Header with Upload */}
      <Header status={status} uploading={uploading} onUpload={handleFileUpload} />

      {/* 2. Messages List */}
      <MessageList messages={messages} loading={loading} />

      {/* 3. Input Box */}
      <ChatInput onSend={handleSendQuestion} loading={loading} />
    </div>
  );
}
