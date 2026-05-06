"use client";

import {
  useState,
  useEffect,
  useRef
} from "react";

import blogData from "../data/blogData";

export default function ChatWidget() {

  const [open, setOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi 👋 Ask me anything about Next.js!"
    }
  ]);

  const [input, setInput] = useState("");

  // 🔥 AUTO SCROLL REF
  const messagesEndRef = useRef(null);

  // 💡 SUGGESTIONS
  const suggestions = [
    "What is Next.js?",
    "Routing",
    "Dynamic Routes",
    "SSR",
    "API Routes"
  ];

  // 🔧 NORMALIZE
  const normalize = (text) =>
    text.toLowerCase().replace(/[^a-z0-9 ]/g, "");

  // 🔥 AUTO SCROLL EFFECT
  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages]);

  // 🔥 MAIN FUNCTION
  const handleSend = async (text) => {

    if (!text.trim()) return;

    const userMsg = {
      role: "user",
      text
    };

    setMessages((prev) => [
      ...prev,
      userMsg
    ]);

    setInput("");

    const normalizedText =
      normalize(text);

    let found = false;

    // 🔥 SEARCH LOCAL BLOG DATA
    for (let blog of blogData) {

      const searchableText = `
        ${blog.title}
        ${blog.content}
        ${blog.keywords.join(" ")}
      `.toLowerCase();

      if (
        searchableText.includes(
          normalizedText
        )
      ) {

        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            text: blog.content
          }
        ]);

        found = true;
        break;
      }
    }

    // 🤖 AI FALLBACK
    if (!found) {

      // loading message
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Finding answer..."
        }
      ]);

      try {

        const res = await fetch(
          "/api/chat",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              message: text,
            }),
          }
        );

        const data =
          await res.json();

        // remove loading message
        setMessages((prev) => [

          ...prev.slice(0, -1),

          {
            role: "bot",
            text: data.reply,
          }

        ]);

      } catch (error) {

        setMessages((prev) => [

          ...prev.slice(0, -1),

          {
            role: "bot",
            text:
              "AI is temporarily unavailable.",
          }

        ]);

      }
    }
  };

  return (
    <>

      {/* 💬 CHAT BUTTON */}
      <div
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 bg-black text-white w-14 h-14 rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:scale-105 transition z-50"
      >
        💬
      </div>

      {/* 🧠 CHAT BOX */}
      {open && (

        <div className="fixed bottom-20 right-2 sm:right-6 w-[95vw] sm:w-[370px] max-w-[370px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50">

          {/* HEADER */}
          <div className="p-4 border-b font-semibold text-lg sm:text-xl">
            NextLearn Assistant 🤖
          </div>

          {/* MESSAGES */}
          <div className="flex-1 p-3 space-y-3 overflow-y-auto max-h-[70vh]">

            {messages.map((msg, i) => (

              <div
                key={i}
                className={`p-3 rounded-xl text-sm max-w-[85%] leading-8 whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-blue-200 ml-auto text-right"
                    : "bg-gray-100"
                }`}
              >
                {msg.text}
              </div>

            ))}

            {/* 🔥 AUTO SCROLL */}
            <div ref={messagesEndRef}></div>

            {/* 💡 SUGGESTIONS */}
            {messages.length === 1 && (

              <div className="space-y-2">

                {suggestions.map((s, i) => (

                  <div
                    key={i}
                    onClick={() => handleSend(s)}
                    className="p-3 border rounded-xl cursor-pointer hover:bg-gray-100 text-sm transition"
                  >
                    {s}
                  </div>

                ))}

              </div>

            )}

          </div>

          {/* INPUT */}
          <div className="flex border-t">

            <input
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              onKeyDown={(e) =>
                e.key === "Enter" &&
                handleSend(input)
              }
              placeholder="Type your question..."
              className="flex-1 p-4 text-sm outline-none"
            />

            <button
              onClick={() => handleSend(input)}
              className="px-5 bg-blue-500 text-white hover:bg-blue-600 transition"
            >
              ➤
            </button>

          </div>

        </div>

      )}

    </>
  );
}