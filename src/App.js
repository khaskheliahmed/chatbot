import React, { useEffect, useRef, useState } from "react";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const ws = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    ws.current = new WebSocket("ws://localhost:5000");

    ws.current.onmessage = (event) => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { text: event.data, sender: "bot" },
      ]);
    };

    return () => ws.current.close();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = () => {
    if (!input.trim()) return;

    ws.current.send(input);

    setMessages((prev) => [
      ...prev,
      { text: input, sender: "user" },
    ]);

    setInput("");
    setTyping(true);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">

      {/* HEADER */}
      <div className="p-4 bg-white border-b text-center font-semibold">
        Chat App
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`px-4 py-2 rounded-lg max-w-xs text-sm ${
                msg.sender === "user"
                  ? "bg-emerald-700 text-white"
                  : "bg-white border"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {typing && (
          <div className="text-gray-500 text-sm">Bot is typing...</div>
        )}

        <div ref={bottomRef} />
      </div>

     
      <div className="p-3 bg-white border-t flex gap-2">
        <input
          className="flex-1 border rounded px-3 py-2 text-sm outline-none"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="bg-yellow-500 text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}