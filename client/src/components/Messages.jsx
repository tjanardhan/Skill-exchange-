import { useEffect, useState } from 'react';

export default function Messages({ recipientId }) {
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState('');

  const token = localStorage.getItem('token');

  // Fetch messages with this recipient
  useEffect(() => {
    fetch(`http://localhost:5000/api/messages/${recipientId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setMessages(data));
  }, [recipientId]);

  // Send message
  const handleSend = async () => {
    if (!content.trim()) return;
    const res = await fetch(`http://localhost:5000/api/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ recipient_id: recipientId, content }),
    });
    const newMsg = await res.json();
    setMessages([...messages, newMsg]);
    setContent('');
  };

  return (
    <div className="border rounded p-4 shadow max-w-lg mx-auto">
      <h2 className="text-lg font-bold mb-2">Chat</h2>

      <div className="h-64 overflow-y-auto border p-2 mb-3 bg-gray-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`mb-2 p-2 rounded ${
              msg.sender_id === recipientId ? 'bg-gray-200' : 'bg-blue-200 text-right ml-auto'
            }`}
          >
            <p>{msg.content}</p>
            <span className="text-xs text-gray-500">{new Date(msg.timestamp).toLocaleString()}</span>
          </div>
        ))}
      </div>

      <div className="flex">
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="flex-grow border rounded-l px-3 py-1"
          placeholder="Type a message..."
        />
        <button
          onClick={handleSend}
          className="bg-blue-500 text-white px-4 py-1 rounded-r"
        >
          Send
        </button>
      </div>
    </div>
  );
}
