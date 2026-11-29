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
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setStatus('Please select a valid PDF file.');
      input.value = '';
      return;
    }

    setUploading(true);
    setStatus(`Uploading ${file.name}...`);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.detail || `Upload failed (${res.status}).`);
      }

      setStatus(data.message);
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: `Document "${file.name}" has been processed and indexed. You can now ask questions about it.` }
      ]);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Failed to upload. Check backend connection.');
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: 'PDF upload failed. Make sure the backend is running and the file contains readable text.' }
      ]);
    } finally {
      setUploading(false);
      input.value = '';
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
