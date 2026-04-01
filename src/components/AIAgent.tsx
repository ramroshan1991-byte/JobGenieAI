import React, { useState, useRef, useEffect } from 'react';
import { useAppStore } from '../store/appStore';
import { Send, X, MessageCircle } from 'lucide-react';
import { dbOperations } from '../db/db';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const AIAgent: React.FC = () => {
  const { aiAgentOpen, toggleAIAgent, chatHistory, addChatMessage } = useAppStore();
  const [messages, setMessages] = useState<Message[]>(chatHistory);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    loadChatHistory();
  }, []);

  const loadChatHistory = async () => {
    try {
      const history = await dbOperations.getAllChatMessages();
      setMessages(
        history.map(m => ({
          ...m,
          timestamp: new Date(m.timestamp)
        }))
      );
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
  };

  const getAIResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase();

    const responses: { [key: string]: string[] } = {
      resume: [
        "📄 Resume Tips: Highlight quantifiable achievements, use action verbs, and tailor keywords to job descriptions. Would you like me to analyze your resume?",
        "Try using power words like 'spearheaded', 'orchestrated', 'optimized' instead of 'worked on' or 'helped'."
      ],
      interview: [
        "🎤 Interview Prep: Practice the STAR method (Situation, Task, Action, Result). Tell me the job role and I'll suggest questions!",
        "Remember to research the company, prepare examples, and ask thoughtful questions about team culture."
      ],
      application: [
        "📝 For better applications: Customize your resume + cover letter for each job, mention specific projects.",
        "Aim to apply to 5-10 jobs per day with a 20% quality rate. Focus on roles with 70%+ skill match."
      ],
      skill: [
        "📚 To identify skill gaps: Compare your skills with top job postings in your target role.",
        "Try learning through: Online courses (Coursera, Udemy), projects, or contributing to open source."
      ],
      network: [
        "🤝 Networking Tips: Personalize LinkedIn messages, mention shared interests, or comment on posts.",
        "Ask for 15-min coffee chats to learn about their role - most people are happy to help!"
      ],
      job: [
        "👀 Finding jobs: Check LinkedIn, Indeed, company careers pages, and industry-specific job boards.",
        "Set up alerts for new jobs and apply within 24 hours of posting for better chances."
      ]
    };

    let selectedResponse = "How can I help you today? Ask about resumes, interviews, applications, skills, networking, or job search strategies! 💡";

    for (const [key, responseList] of Object.entries(responses)) {
      if (lower.includes(key)) {
        selectedResponse = responseList[Math.floor(Math.random() * responseList.length)];
        break;
      }
    }

    return selectedResponse;
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      await dbOperations.addChatMessage({
        id: userMessage.id,
        role: 'user',
        content: userMessage.content,
        timestamp: userMessage.timestamp.getTime()
      });
    } catch (error) {
      console.error('Failed to save message:', error);
    }

    // Simulate AI response delay
    setTimeout(async () => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getAIResponse(input),
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiResponse]);
      setLoading(false);

      try {
        await dbOperations.addChatMessage({
          id: aiResponse.id,
          role: 'assistant',
          content: aiResponse.content,
          timestamp: aiResponse.timestamp.getTime()
        });
      } catch (error) {
        console.error('Failed to save AI response:', error);
      }
    }, 800);
  };

  if (!aiAgentOpen) {
    return (
      <button
        onClick={toggleAIAgent}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-40"
      >
        <MessageCircle size={24} className="text-white" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-dark-800 border border-gray-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slide-in-right z-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <MessageCircle size={20} className="text-white" />
          <div>
            <h3 className="text-white font-bold">JobGenieAI Assistant</h3>
            <p className="text-xs text-blue-100">Always here to help 🚀</p>
          </div>
        </div>
        <button
          onClick={toggleAIAgent}
          className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-all"
        >
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full text-center">
            <div className="text-gray-400">
              <MessageCircle size={40} className="mx-auto mb-3 opacity-50" />
              <p className="text-sm">Start a conversation!</p>
              <p className="text-xs text-gray-500 mt-2">Ask about resume, interviews, or job search</p>
            </div>
          </div>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-4 py-3 rounded-lg ${
                message.role === 'user'
                  ? 'bg-blue-500 bg-opacity-80 text-white rounded-br-none'
                  : 'bg-dark-700 text-gray-100 rounded-bl-none border border-gray-600'
              }`}
            >
              <p className="text-sm">{message.content}</p>
              <p className="text-xs mt-1 opacity-60">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-dark-700 text-gray-100 px-4 py-3 rounded-lg rounded-bl-none border border-gray-600">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-700 bg-dark-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask me anything..."
            className="flex-1 bg-dark-600 border border-gray-600 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          <button
            onClick={handleSendMessage}
            disabled={loading || !input.trim()}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 text-white p-2 rounded-lg transition-all disabled:cursor-not-allowed"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAgent;
