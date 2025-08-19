import React, { useState } from 'react';
import { MessageCircle, Send, Sparkles } from 'lucide-react';
import { BirthDetails, askAstrologyQuestion } from '../services/geminiApi';

interface QuestionChatProps {
  birthDetails: BirthDetails;
}

interface ChatMessage {
  type: 'question' | 'answer';
  content: string;
  timestamp: Date;
}

export const QuestionChat: React.FC<QuestionChatProps> = ({ birthDetails }) => {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || loading) return;

    const newQuestion = question.trim();
    setQuestion('');
    
    // Add question to messages
    setMessages(prev => [...prev, {
      type: 'question',
      content: newQuestion,
      timestamp: new Date()
    }]);

    setLoading(true);
    try {
      const answer = await askAstrologyQuestion(newQuestion, birthDetails);
      setMessages(prev => [...prev, {
        type: 'answer',
        content: answer,
        timestamp: new Date()
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        type: 'answer',
        content: 'I apologize, but I cannot provide an answer at this moment. Please try again later.',
        timestamp: new Date()
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-black/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-6 border border-orange-500/20 shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <MessageCircle className="w-8 h-8 text-orange-400" />
        <div>
          <h3 className="text-2xl font-bold text-white">Ask the Oracle</h3>
          <p className="text-orange-200">Get personalized astrological guidance</p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="space-y-4 max-h-64 overflow-y-auto custom-scrollbar mb-6">
        {messages.length === 0 ? (
          <div className="text-center py-8 text-orange-300">
            <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Ask me anything about your astrological journey...</p>
          </div>
        ) : (
          messages.map((message, index) => (
            <div key={index} className={`flex ${message.type === 'question' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl ${
                message.type === 'question' 
                  ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white ml-4' 
                  : 'bg-black/60 text-orange-100 mr-4 border border-orange-500/20'
              }`}>
                <p className="leading-relaxed">{message.content}</p>
                <p className={`text-xs mt-2 opacity-70 ${
                  message.type === 'question' ? 'text-orange-100' : 'text-orange-300'
                }`}>
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-black/60 text-orange-100 p-4 rounded-2xl mr-4 border border-orange-500/20">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <span className="ml-2 text-sm">Consulting cosmic wisdom...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Question Input */}
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about love, career, health, or any life aspect..."
          className="flex-1 px-4 py-3 bg-black/60 border border-orange-500/30 rounded-xl text-white placeholder-orange-300/50 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 focus:outline-none transition-all"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={!question.trim() || loading}
          className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 disabled:from-gray-600 disabled:to-gray-700 text-white rounded-xl transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-orange-500/25"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};