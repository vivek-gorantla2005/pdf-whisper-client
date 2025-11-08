"use client";
import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { SendHorizonal } from "lucide-react";
import { EncryptedText } from "./ui/encrypted-text";
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";
import { Skeleton } from "./ui/skeleton";
import { io, Socket } from "socket.io-client";

const Chat = () => {
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [pdfId, setPdfId] = useState<string | null>(null);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    setPdfId(localStorage.getItem("pdfId"));

    const socket = io("http://localhost:5050", { transports: ["websocket"] });
    socketRef.current = socket;

    socket.on("stream_complete", (data) => {
      setIsLoading(false);
      setMessages((prev) => [...prev, { sender: "bot", text: data.answer }]);
    });


    socket.on("stream_error", (err) => {
      console.error("Stream error:", err);
      setIsLoading(false);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Error generating response." },
      ]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !pdfId) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch(
        `http://localhost:9000/query?inp=${encodeURIComponent(input)}&id=${pdfId}`
      );
      if (!res.ok) throw new Error("Failed to query backend");
    } catch (err) {
      console.error("Query error:", err);
      setIsLoading(false);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Something went wrong. Try again." },
      ]);
    }
  };

  return (
    <div className="relative flex flex-col text-white bg-[#141414] rounded-2xl m-2 h-165">
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
        {messages.length > 0 ? (
          <>
            {messages.map((msg, idx) => (
              <div key={idx}>
                <div
                  className={`flex gap-4 items-center ${msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                >
                  {msg.sender === "bot" && (
                    <Avatar>
                      <AvatarImage
                        src="https://github.com/shadcn.png"
                        width={40}
                        height={40}
                        alt="@bot"
                        className="rounded-4xl"
                      />
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                  )}

                  <div
                    className={`max-w-[70%] px-4 py-2 rounded-2xl shadow-md text-sm sm:text-base break-words ${msg.sender === "user"
                        ? "bg-[#a6301b] text-white rounded-tr-none"
                        : "bg-[#1a1a1a] text-gray-200 border border-white/10 rounded-tl-none"
                      }`}
                  >
                    {msg.text}
                  </div>

                  {msg.sender === "user" && (
                    <Avatar>
                      <AvatarImage
                        src="https://avatars.githubusercontent.com/u/00000000?v=4"
                        width={40}
                        height={40}
                        alt="@user"
                        className="rounded-4xl"
                      />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              </div>
            ))}

            {/* Loader */}
            {isLoading && (
              <div className="flex gap-4 items-center justify-start">
                <Avatar>
                  <AvatarImage
                    src="https://github.com/shadcn.png"
                    width={40}
                    height={40}
                    alt="@bot"
                    className="rounded-4xl"
                  />
                  <AvatarFallback>AI</AvatarFallback>
                </Avatar>

                <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-2">
                  <Skeleton className="h-2 w-2 rounded-full bg-gray-500 animate-pulse" />
                  <Skeleton className="h-2 w-2 rounded-full bg-gray-500 animate-pulse delay-150" />
                  <Skeleton className="h-2 w-2 rounded-full bg-gray-500 animate-pulse delay-300" />
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400">
            <EncryptedText
              text="Start Chatting with PDF"
              encryptedClassName="text-neutral-500"
              revealedClassName="text-neutral-600"
              revealDelayMs={50}
            />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <form
        onSubmit={handleSend}
        className="sticky bottom-0 w-full p-4 bg-gradient-to-t from-black/60 to-transparent backdrop-blur-md"
      >
        <div
          className="flex items-center gap-3 backdrop-blur-md border border-white/20 shadow-lg
                     rounded-2xl p-3 hover:bg-white/15 transition-all duration-300 ease-in-out"
        >
          <input
            type="text"
            placeholder="Ask something amazing..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent text-white placeholder-gray-400 focus:outline-none"
          />

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="p-2 rounded-xl bg-[#a6301b] shadow-md hover:shadow-lg"
          >
            <SendHorizonal size={18} className="text-white" />
          </motion.button>
        </div>
      </form>
    </div>
  );
};

export default Chat;
