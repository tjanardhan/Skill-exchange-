import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState('');
  const { userId } = useParams(); // receiverId from route
  const receiverId = parseInt(userId, 10);
  const bottomRef = useRef(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:5000/api/messages/${receiverId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error('Failed to fetch messages');
        const data = await res.json();
        setMessages(data);
      } catch (err) {
        console.error(err);
        alert('Failed to load messages');
      }
    };

    fetchMessages();
  }, [receiverId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch('http://localhost:5000/api/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ receiver_id: receiverId, content }),
    });

    if (res.ok) {
      const newMsg = await res.json();
      setMessages([...messages, newMsg]);
      setContent('');
    } else {
      alert('Message sending failed');
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Messages</h2>
      <div className="space-y-2 mb-4 max-h-[400px] overflow-y-auto">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`p-2 rounded ${
              msg.sender_id === receiverId ? 'bg-gray-200' : 'bg-blue-100'
            }`}
          >
            <p>{msg.content}</p>
            <small className="text-xs text-gray-500">
              {new Date(msg.timestamp).toLocaleString()}
            </small>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="flex gap-2">
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="flex-1 border rounded px-2 py-1"
          placeholder="Type your message..."
        />
        <button onClick={sendMessage} className="bg-green-600 text-white px-4 py-1 rounded">
          Send
        </button>
      </div>
    </div>
  );
}
