"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  MessageSquareText,
  X,
  Send,
  Trash2,
  Bot,
  User,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MarkdownRenderer from "./MarkdownRenderer";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-1",
      role: "assistant",
      content:
        "Hello. I am the AI Assistant for Paragon General Contracting in Naples, FL.\n\nOur main office is located at **2780 S. Horseshoe Dr, Suite 1, Naples, FL 34104**.\n\nHow can I assist you with custom home builds, condo renovations, office locations, or project inquiries today?",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      inputRef.current?.focus();
    }
  }, [isOpen, messages]);

  const promptSuggestions = [
    "Where is Paragon's office located?",
    "What services do you offer in Naples?",
    "How do high-rise condo renovations work?",
    "Who leads Paragon General Contracting?",
    "How can I request a project quote?",
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input.trim();
    if (!query || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: query,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setIsLoading(true);

    try {
      const apiMessages = [...messages, userMsg].map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!res.ok) {
        throw new Error("Failed to connect to AI server.");
      }

      const data = await res.json();

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          data.content ||
          "I apologize, I could not complete your request at this moment.",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "I experienced a connection issue. Please check your network or reach our office directly at **2780 S. Horseshoe Dr, Suite 1, Naples, FL 34104** or call [239-643-7900](tel:+12396437900).",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        role: "assistant",
        content:
          "Conversation history cleared. How can I assist you with Paragon General Contracting's services or office location at **2780 S. Horseshoe Dr, Suite 1, Naples, FL**?",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
  };

  return (
    <>
      {/* Premium Amber Gold Floating Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-amber-400 hover:bg-amber-300 text-[#0D1117] shadow-xl border border-amber-300 flex items-center justify-center cursor-pointer transition-all duration-300"
        aria-label="Toggle AI Assistant"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 font-bold" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageSquareText className="w-5 h-5 sm:w-6 sm:h-6 fill-[#0D1117]" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Floating Chat Popover Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-18 sm:bottom-22 right-3 sm:right-6 z-50 w-[92vw] sm:w-[370px] h-[480px] sm:h-[510px] max-h-[80vh] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header Bar: Official Paragon Logo Image + AI Assistant Title */}
            <div className="bg-[#0D1117] text-white px-4 py-3 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Image
                  src="/images/paragon-logo-white.svg"
                  alt="Paragon Logo"
                  width={130}
                  height={32}
                  className="h-6 w-auto object-contain"
                />
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 border-l border-slate-700 pl-2">
                  AI Assistant
                </span>
              </div>

              <div className="flex items-center gap-1">
                {/* Clear Chat Button */}
                <button
                  onClick={handleClearChat}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Clear Chat History"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                {/* Close Window Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Close Chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-grow p-3.5 sm:p-4 overflow-y-auto space-y-3.5 bg-slate-50">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2 ${
                    msg.role === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <div
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5 ${
                      msg.role === "user"
                        ? "bg-slate-900 text-white"
                        : "bg-amber-400 text-[#0D1117] font-bold"
                    }`}
                  >
                    {msg.role === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                  </div>

                  <div
                    className={`max-w-[82%] p-3 rounded-xl sm:rounded-2xl shadow-sm text-xs sm:text-sm ${
                      msg.role === "user"
                        ? "bg-[#0D1117] text-white rounded-tr-none"
                        : "bg-white text-slate-900 border border-slate-200 rounded-tl-none"
                    }`}
                  >
                    <MarkdownRenderer content={msg.content} />
                    <span
                      className={`text-[9px] block text-right mt-1 font-light ${
                        msg.role === "user" ? "text-slate-400" : "text-slate-400"
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-400 text-[#0D1117] flex items-center justify-center text-xs flex-shrink-0 mt-0.5 font-bold">
                    <Bot className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <div className="bg-white border border-slate-200 p-2.5 sm:p-3 rounded-xl rounded-tl-none shadow-sm flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 text-amber-500 animate-spin" />
                    <span className="text-xs text-slate-600 font-light">
                      Thinking...
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Clean Prompt Suggestions */}
            {messages.length <= 2 && !isLoading && (
              <div className="px-3 py-2 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                {promptSuggestions.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(prompt)}
                    className="px-2.5 py-1 rounded-full text-[11px] bg-slate-100 hover:bg-[#0D1117] hover:text-white text-slate-800 font-medium transition-all flex-shrink-0 cursor-pointer border border-slate-200"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-2.5 sm:p-3 bg-white border-t border-slate-200 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-grow px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D1117] focus:bg-white transition-all text-slate-900 placeholder-slate-400"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#0D1117] hover:bg-slate-800 text-white flex items-center justify-center transition-all cursor-pointer disabled:opacity-40 flex-shrink-0"
                title="Send Message"
              >
                <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
