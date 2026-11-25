'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Bot,
  X,
  Send,
  Sparkles,
  User,
  RotateCcw,
  Compass,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

interface AiCopilotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * AiCopilotModal Component - Warm Analog Studio Theme (ref2)
 */
export const AiCopilotModal: React.FC<AiCopilotModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Hello! I'm Yousef's portfolio assistant. Ask me anything about his full-stack builds, AWS & GCP infrastructure, PyTorch work, or internship accomplishments!`,
      timestamp: 'Just now',
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const quickPrompts = [
    'What did Yousef build at Codebrave?',
    "What is Yousef's core tech stack?",
    'Tell me about the Miami Sunshine Store',
    'Tell me about the Tomato Disease Classifier',
    'How can I contact Yousef?',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      document.body.style.overflow = 'hidden';
      if (window.innerWidth >= 640) {
        setTimeout(() => inputRef.current?.focus(), 150);
      }
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, messages, isTyping]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    const lower = text.toLowerCase();
    let fullResponse = '';

    if (
      lower.includes('codebrave') ||
      lower.includes('internship') ||
      lower.includes('work') ||
      lower.includes('intern')
    ) {
      fullResponse = `At Codebrave, Yousef worked as a Full-Stack Developer Intern contributing to a student and training management portal for students, teachers, and trainers.\n\nKey accomplishments:\n• Configured GCP Cloud Run and Cloud Build CI/CD pipelines.\n• Wrote and maintained Terraform scripts for Infrastructure as Code (IaC).\n• Designed relational PostgreSQL database schemas using Prisma ORM.`;
    } else if (lower.includes('agile labs') || lower.includes('agile')) {
      fullResponse = `At The Agile Labs, Yousef built web and cross-platform mobile applications using the MERN stack (MongoDB, Express.js, React, Node.js) and React Native, adhering to strict MVC architecture in an Agile sprint environment.`;
    } else if (
      lower.includes('skill') ||
      lower.includes('stack') ||
      lower.includes('technology') ||
      lower.includes('technologies')
    ) {
      fullResponse = `Yousef's verified resume stack includes:\n\n• Frontend & Mobile: React, React Native, Expo, TypeScript, JavaScript, HTML & CSS\n• Backend & Databases: Node.js, Express.js, PostgreSQL, Prisma, MongoDB, MVC Architecture\n• Cloud & Infrastructure: AWS Certified Cloud Practitioner (CLF-C02), GCP (Cloud Run & Cloud Build), Terraform, Git\n• Languages & CMS: Python, C++, Java, WordPress`;
    } else if (
      lower.includes('education') ||
      lower.includes('university') ||
      lower.includes('degree') ||
      lower.includes('liu') ||
      lower.includes('saida')
    ) {
      fullResponse = `Yousef is pursuing Computer Engineering at the Lebanese International University (LIU) in Saida (2025 – 2028), and holds certifications from AWS (CLF-C02), Codebrave Python & Web Dev, and the LebNet Tech Fellows AI Program.`;
    } else if (
      lower.includes('project') ||
      lower.includes('build') ||
      lower.includes('miami') ||
      lower.includes('tomato') ||
      lower.includes('store') ||
      lower.includes('classifier')
    ) {
      fullResponse = `Yousef has two featured case studies:\n\n1. Miami Sunshine Summer Store: Full-stack MERN e-commerce platform with Redux Toolkit, JWT auth, infinite-scroll pagination, and Stripe Checkout Sessions.\n2. Leaf Diagnostics: Tomato Disease Classifier: Custom 5-stage PyTorch CNN reaching 95.1% validation accuracy across 6 classes, served via FastAPI.`;
    } else if (
      lower.includes('contact') ||
      lower.includes('email') ||
      lower.includes('hire') ||
      lower.includes('reach') ||
      lower.includes('phone')
    ) {
      fullResponse = `You can reach Yousef directly:\n\n• Email: yousef.abdallah.lbx@gmail.com\n• Phone: +961 70646225\n• Location: Beirut / Saida, Lebanon (Open to Remote)\n• Form: Submit a message via the Contact section below.`;
    } else {
      const match = portfolioData.aiCopilotKnowledge.find((k) =>
        lower.includes(k.question.toLowerCase().slice(0, 15))
      );
      if (match) {
        fullResponse = match.answer;
      } else {
        fullResponse = `Yousef is a Computer Engineering student and Full-Stack / AI Systems Developer experienced with React, React Native, Node.js, PostgreSQL, AWS, GCP Cloud Run, Terraform, and PyTorch. Ask about his internships, projects, or contact details!`;
      }
    }

    let currentIdx = 0;
    const chunkSize = 4;
    const interval = setInterval(() => {
      currentIdx += chunkSize;
      const partial = fullResponse.slice(0, currentIdx);

      setMessages((prev) => {
        const lastMsg = prev[prev.length - 1];
        if (lastMsg && lastMsg.id === 'streaming-temp') {
          return [...prev.slice(0, -1), { ...lastMsg, text: partial }];
        }
        return [
          ...prev,
          {
            id: 'streaming-temp',
            sender: 'assistant',
            text: partial,
            timestamp: new Date().toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            }),
          },
        ];
      });

      if (currentIdx >= fullResponse.length) {
        clearInterval(interval);
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === 'streaming-temp'
              ? { ...msg, id: Date.now().toString(), text: fullResponse }
              : msg
          )
        );
        setIsTyping(false);
      }
    }, 18);
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'assistant',
        text: `Conversation restarted. What would you like to know about Yousef?`,
        timestamp: 'Just now',
      },
    ]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6">
      <div
        className="absolute inset-0 bg-ink/70 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full sm:max-w-xl h-[88vh] sm:h-[640px] max-h-[92vh] bg-paper border border-ink/15 rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col z-10 overflow-hidden">
        <div className="sm:hidden w-full flex items-center justify-center pt-2.5 pb-1 bg-mustard">
          <div className="w-10 h-1 rounded-full bg-ink/25" />
        </div>

        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-mustard border-b border-ink/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-ink text-mustard flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-ink text-base sm:text-lg leading-tight">
                  Portfolio Assistant
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-ink text-paper">
                  Online
                </span>
              </div>
              <p className="text-[11px] text-ink-soft font-mono">
                Ask about background, projects &amp; skills
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleReset}
              className="p-2 rounded-full bg-paper/75 hover:bg-ink hover:text-paper text-ink transition-colors cursor-pointer"
              title="Reset conversation"
              aria-label="Reset conversation"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-paper/75 hover:bg-ink hover:text-paper text-ink transition-colors cursor-pointer"
              title="Close modal"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 bg-paper">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 sm:gap-3 ${
                  isUser ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs mt-0.5 ${
                    isUser
                      ? 'bg-terracotta text-paper'
                      : 'bg-ink text-mustard'
                  }`}
                >
                  {isUser ? (
                    <User className="w-3.5 h-3.5" />
                  ) : (
                    <Bot className="w-3.5 h-3.5" />
                  )}
                </div>

                <div
                  className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-mustard text-ink font-medium rounded-tr-xs'
                      : 'bg-paper-bright border border-ink/10 text-ink rounded-tl-xs'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.text}</div>
                  <div className="text-[10px] mt-1.5 font-mono text-ink/55 text-right">
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}

          {isTyping && messages[messages.length - 1]?.sender === 'user' && (
            <div className="flex items-center gap-2 text-terracotta font-mono text-xs pl-9 font-bold">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>Synthesizing response...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="px-4 py-2.5 border-t border-ink/10 bg-sand/45 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="text-[10px] font-mono font-bold text-ink flex items-center gap-1 shrink-0 uppercase tracking-wider">
              <Compass className="w-3 h-3 text-terracotta" />
              <span>Try:</span>
            </span>
            {quickPrompts.map((prompt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSend(prompt)}
                disabled={isTyping}
                className="px-3 py-1.5 rounded-full border border-ink/15 bg-paper hover:bg-ink hover:text-paper text-[11px] font-mono font-semibold text-ink transition-colors cursor-pointer shrink-0 disabled:opacity-40"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 sm:p-4 bg-paper-bright border-t border-ink/10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask anything about Yousef's experience..."
              className="flex-1 bg-paper border border-ink/15 rounded-full px-4 py-3 text-base sm:text-sm text-ink placeholder:text-stone focus:outline-none focus:border-terracotta transition-colors"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="p-3.5 rounded-full bg-ink hover:bg-terracotta text-paper disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
