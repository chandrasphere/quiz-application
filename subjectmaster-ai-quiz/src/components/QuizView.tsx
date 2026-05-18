import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ArrowRight, BookOpen } from 'lucide-react';
import { QuizQuestion } from '../types';

interface QuizViewProps {
  questions: QuizQuestion[];
  subject: string;
  onComplete: (score: number) => void;
  key?: string;
}

export default function QuizView({ questions, subject, onComplete }: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIndex];

  const handleOptionClick = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    if (option === currentQuestion.answer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(i => i + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onComplete(score + (selectedOption === currentQuestion.answer ? 0 : 0)); // Score is already updated in handleOptionClick
      onComplete(score);
    }
  };

  // Correcting the score passing logic (score is already updated in handleOptionClick)
  const finish = () => onComplete(score);

  return (
    <div className="max-w-2xl w-full mx-auto">
      <div className="mb-8 flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 p-2 rounded-xl text-blue-600">
            <BookOpen size={20} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 leading-none mb-1">{subject}</h3>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Custom AI Quiz</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-bold text-gray-900">{currentIndex + 1} / {questions.length}</p>
          <div className="w-24 h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
            <motion.div 
              className="h-full bg-blue-600"
              initial={{ width: 0 }}
              animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white border border-gray-200 rounded-3xl shadow-sm p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-10 leading-tight">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3 mb-10">
            {currentQuestion.options.map((option) => {
              const isSelected = selectedOption === option;
              const isCorrect = option === currentQuestion.answer;
              
              let buttonStyle = "border-gray-100 hover:border-blue-200 hover:bg-blue-50/30";
              if (isAnswered) {
                if (isCorrect) buttonStyle = "border-green-500 bg-green-50 text-green-900";
                else if (isSelected) buttonStyle = "border-red-500 bg-red-50 text-red-900";
                else buttonStyle = "border-gray-50 opacity-40";
              }

              return (
                <button
                  key={option}
                  disabled={isAnswered}
                  onClick={() => handleOptionClick(option)}
                  className={`w-full text-left p-5 border-2 rounded-2xl font-bold transition-all flex justify-between items-center ${buttonStyle} ${
                    isSelected && !isAnswered ? 'ring-4 ring-blue-100 border-blue-500' : ''
                  }`}
                >
                  <span>{option}</span>
                  {isAnswered && isCorrect && <CheckCircle2 className="text-green-600" size={24} />}
                  {isAnswered && isSelected && !isCorrect && <XCircle className="text-red-600" size={24} />}
                </button>
              );
            })}
          </div>

          <button
            onClick={currentIndex + 1 === questions.length ? finish : handleNext}
            disabled={!isAnswered}
            className={`w-full font-bold py-5 rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2 ${
              isAnswered 
              ? 'bg-gray-900 text-white hover:bg-black shadow-gray-200' 
              : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
            }`}
          >
            {currentIndex + 1 === questions.length ? 'Finish Quiz' : 'Next Question'}
            <ArrowRight size={20} />
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
