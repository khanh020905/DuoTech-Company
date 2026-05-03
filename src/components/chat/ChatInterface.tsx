"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Loader2 } from 'lucide-react';
import LeadForm from './LeadForm';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatInterface({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, showForm]);

  // Check if the latest assistant message contains [SHOW_FORM]
  const checkForFormTrigger = (content: string) => {
    if (content.includes('[SHOW_FORM]')) {
      setShowForm(true);
    }
  };

  // Tech stack brand colors
  const TECH_COLORS: Record<string, string> = {
    'Next\\.js': '#0070f3',      // Next.js blue
    'Node\\.js': '#68a063',      // Node.js green
    'Express': '#ffffff',         // Express white
    'Tailwind(?:\\s*CSS)?': '#06b6d4', // Tailwind cyan
    'TypeScript': '#3178c6',     // TypeScript blue
    'React': '#61dafb',          // React cyan
    'MongoDB': '#47a248',        // MongoDB green
    'PostgreSQL': '#336791',     // PostgreSQL blue
  };

  // Strip [SHOW_FORM] and highlight tech names
  const cleanContent = (content: string) => {
    let cleaned = content.replace(/\[SHOW_FORM\]/g, '').trim();
    
    // Wrap tech names in colored spans
    for (const [pattern, color] of Object.entries(TECH_COLORS)) {
      const regex = new RegExp(`(?<!\\w)(${pattern})(?!\\w)`, 'gi');
      cleaned = cleaned.replace(regex, `<span style="color:${color};font-weight:600">$1</span>`);
    }
    
    return cleaned;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const errorMsg = errorData?.error || `Server error (${response.status})`;
        throw new Error(errorMsg);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No reader');

      let assistantContent = '';
      setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') break;
            try {
              const json = JSON.parse(data);
              const content = json.choices[0]?.delta?.content || '';
              assistantContent += content;
              
              setMessages((prev) => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1].content = assistantContent;
                return newMessages;
              });
            } catch (e) {
              // Ignore parse errors for partial chunks
            }
          }
        }
      }

      // Check for form trigger after streaming completes
      checkForFormTrigger(assistantContent);

    } catch (error: any) {
      console.error('Chat Error:', error);
      const errorMessage = error?.message?.includes('429') || error?.message?.includes('bận')
        ? 'Hệ thống đang bận, anh/chị vui lòng thử lại sau vài giây nhé! 🙏'
        : 'Xin lỗi, đã có lỗi xảy ra. Anh/chị vui lòng gửi lại tin nhắn nhé! 🙏';
      // Remove the empty assistant message that was added for streaming
      setMessages((prev) => {
        const filtered = prev.filter((m, i) => !(i === prev.length - 1 && m.role === 'assistant' && m.content === ''));
        return [...filtered, { role: 'assistant', content: errorMessage }];
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className="w-full max-w-2xl h-[500px] bg-[#0B0B0F] rounded-3xl border border-white/10 shadow-2xl flex flex-col overflow-visible relative"
    >
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5 relative z-10 rounded-t-3xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold">DT</div>
          <div>
            <h3 className="font-bold text-sm">Duo Tech AI Assistant</h3>
            <p className="text-[10px] text-blue-400 font-medium">Trực tuyến</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <X size={18} />
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide relative z-10">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
            <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center">
              <Send size={24} className="text-blue-400" />
            </div>
            <p className="text-sm max-w-[200px]">Xin chào! Tôi có thể giúp gì cho bạn về dịch vụ của Duo Tech?</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-white/10 text-gray-200 rounded-tl-none border border-white/5'
            }`}>
              {msg.role === 'assistant' ? (
                <div className="prose prose-invert prose-sm max-w-none text-left [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_table]:text-xs [&_th]:px-2 [&_td]:px-2 [&_th]:py-1 [&_td]:py-1 [&_table]:border-collapse [&_th]:border [&_td]:border [&_th]:border-white/20 [&_td]:border-white/20">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>{cleanContent(msg.content)}</ReactMarkdown>
                </div>
              ) : (
                msg.content
              )}
            </div>
          </motion.div>
        ))}

        {isLoading && messages[messages.length - 1]?.role !== 'assistant' && (
          <div className="flex justify-start">
            <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none border border-white/5">
              <Loader2 size={16} className="animate-spin text-blue-400" />
            </div>
          </div>
        )}

        {/* Lead Form — triggered by [SHOW_FORM] */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <LeadForm
                chatTranscript={messages}
                onSubmitted={() => setFormSubmitted(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input */}
      {!formSubmitted ? (
        <form onSubmit={handleSubmit} className="p-4 bg-black/20 border-t border-white/10 rounded-b-3xl">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập tin nhắn..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-6 pr-12 focus:outline-none focus:border-blue-500/50 transition-colors text-sm"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-600 rounded-full hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600 transition-all shadow-lg"
            >
              {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
            </button>
          </div>
        </form>
      ) : (
        <div className="p-4 bg-black/20 border-t border-white/10 rounded-b-3xl text-center">
          <p className="text-xs text-gray-500">Cuộc trò chuyện đã kết thúc</p>
        </div>
      )}
    </motion.div>
  );
}
