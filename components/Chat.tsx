"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { SendHorizonal } from "lucide-react";
import { EncryptedText } from "./ui/encrypted-text";
import { AvatarFallback } from "@radix-ui/react-avatar";
import { Avatar } from "@radix-ui/react-avatar";
import { Skeleton } from "./ui/skeleton";
const Chat = () => {
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>(
    []
  );
  const [input, setInput] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    setInput("");
  };

  return (
    <div className="relative flex flex-col text-white bg-[#141414] rounded-2xl m-2 h-165">
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
        {messages.length > 0 ? (
          messages.map((msg, idx) => (
            <div
              key={idx}
            >
              <div className="flex gap-4">
                <Avatar className="rounded-lg">
                  <AvatarFallback>V</AvatarFallback>
                </Avatar>
                {msg.text}
              </div>
            </div>
          ))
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
      </div>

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
            className="p-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 shadow-md hover:shadow-lg"
          >
            <SendHorizonal size={18} className="text-white" />
          </motion.button>
        </div>
      </form>
    </div>
  );
};

export default Chat;
