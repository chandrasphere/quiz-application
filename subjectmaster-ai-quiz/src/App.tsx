import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import LandingPage from './components/LandingPage';
import QuizView from './components/QuizView';
import ResultView from './components/ResultView';
import { QuizQuestion } from './types';

export default function App() {
  const [screen, setScreen] = useState<'landing' | 'quiz' | 'result'>('landing');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [subject, setSubject] = useState('');
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateQuiz = async (topic: string, apiKey: string) => {
    setIsLoading(true);
    setError(null);
    setSubject(topic);

    try {
      const response = await fetch('/api/quiz/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, apiKey }),
      });

      if (!response.ok) {
        throw new Error('Could not generate quiz. Check your connection or API key.');
      }

      const data = await response.json();
      if (data.length === 0) throw new Error('No questions were generated.');
      
      setQuestions(data);
      setScreen('quiz');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const completeQuiz = (finalScore: number) => {
    setScore(finalScore);
    setScreen('result');
  };

  const restart = () => {
    setScreen('landing');
    setQuestions([]);
    setSubject('');
    setScore(0);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 font-sans">
      {/* Decorative blobs */}
      <div className="fixed top-0 right-0 w-[50vw] h-[50vw] bg-blue-100/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[40vw] h-[40vw] bg-yellow-100/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <main className="relative z-10 w-full">
        {error && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-bounce-in">
            <div className="bg-red-600 text-white px-6 py-3 rounded-full font-bold shadow-xl flex items-center gap-3">
              <span className="text-lg">⚠️</span>
              {error}
              <button onClick={() => setError(null)} className="ml-4 hover:underline">X</button>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {screen === 'landing' && (
            <LandingPage key="landing" onGenerate={generateQuiz} isLoading={isLoading} />
          )}

          {screen === 'quiz' && (
            <QuizView 
              key="quiz"
              questions={questions} 
              subject={subject} 
              onComplete={completeQuiz} 
            />
          )}

          {screen === 'result' && (
            <ResultView 
              key="result"
              score={score} 
              total={questions.length} 
              subject={subject} 
              onRestart={restart} 
            />
          )}
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-8 text-center w-full pointer-events-none">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-300">
          Powered by Gemini AI • 2026 Engine
        </p>
      </footer>
    </div>
  );
}
