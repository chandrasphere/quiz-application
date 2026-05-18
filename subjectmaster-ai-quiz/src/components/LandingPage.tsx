import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Brain } from 'lucide-react';

interface LandingPageProps {
  onGenerate: (topic: string, apiKey: string) => void;
  isLoading: boolean;
  key?: string;
}

export default function LandingPage({ onGenerate, isLoading }: LandingPageProps) {
  const [topic, setTopic] = useState('');
  const [apiKey, setApiKey] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!apiKey.trim()) {
      alert("Please enter your API Key first.");
      return;
    }
    if (topic.trim()) {
      onGenerate(topic.trim(), apiKey.trim());
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl w-full mx-auto text-center"
    >
      <div className="mb-8 flex justify-center">
        <div className="bg-blue-600 p-4 rounded-3xl shadow-xl shadow-blue-200 rotation-6">
          <Brain size={48} className="text-white" />
        </div>
      </div>
      
      <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-4 tracking-tight">
        Custom <span className="text-blue-600">AI Quiz</span>
      </h1>
      <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
        Set your API key and subject to let Gemini build a professional quiz just for you.
      </p>

      <div className="space-y-4 mb-12">
        <div className="text-left max-w-md mx-auto">
          <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2 ml-4">
            Gemini API Key
          </label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter your Gemini API Key to start..."
            className="w-full bg-white border-2 border-gray-100 p-4 rounded-2xl text-sm font-medium shadow-xl shadow-gray-100 focus:border-blue-500 transition-all outline-none"
          />
          <a 
            href="https://aistudio.google.com/app/apikey" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block mt-2 ml-4 text-[10px] font-bold text-blue-600 hover:underline"
          >
            Get your API key here &rarr;
          </a>
        </div>

        <form onSubmit={handleSubmit} className="relative group max-w-md mx-auto">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter any subject (e.g., Physics)..."
            disabled={isLoading}
            className="w-full bg-white border-2 border-gray-100 p-5 pr-16 rounded-2xl text-lg font-medium shadow-2xl shadow-gray-100 focus:border-blue-500 transition-all outline-none"
          />
          <button
            type="submit"
            disabled={isLoading || !topic.trim() || !apiKey.trim()}
            className="absolute right-2 top-2 bottom-2 bg-blue-600 text-white px-5 rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors disabled:bg-gray-200 disabled:cursor-not-allowed group"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Search size={20} className="group-hover:scale-110 transition-transform" />
            )}
          </button>
        </form>
      </div>
      
      {isLoading && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 text-blue-600 font-bold animate-pulse"
        >
          Generating your custom quiz... Please wait
        </motion.p>
      )}

      <div className="mt-16 flex flex-wrap justify-center gap-3">
        {['History', 'Science', 'Coding', 'Movies', 'Nature'].map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setTopic(tag)}
            className="px-5 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-bold hover:bg-gray-200 transition-colors"
          >
            {tag}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
