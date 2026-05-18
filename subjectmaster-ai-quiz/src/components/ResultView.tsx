import { motion } from 'motion/react';
import { Trophy, RefreshCw, Star, Info } from 'lucide-react';

interface ResultViewProps {
  score: number;
  total: number;
  subject: string;
  onRestart: () => void;
  key?: string;
}

export default function ResultView({ score, total, subject, onRestart }: ResultViewProps) {
  const percentage = Math.round((score / total) * 100);
  
  const getMessage = () => {
    if (percentage === 100) return "Global Expert!";
    if (percentage >= 80) return "Brilliant Mind!";
    if (percentage >= 60) return "Great Effort!";
    if (percentage >= 40) return "Keep Practicing!";
    return "Time to Study!";
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-xl w-full mx-auto"
    >
      <div className="bg-white border border-gray-100 rounded-[3rem] shadow-2xl shadow-gray-200 p-10 md:p-14 text-center">
        <div className="inline-flex bg-yellow-400 p-6 rounded-full border-[8px] border-white shadow-xl mb-10 -mt-24">
          <Trophy className="w-12 h-12 text-yellow-900" />
        </div>
        
        <h1 className="text-4xl font-black text-gray-900 mb-2 leading-tight">Quiz Finished!</h1>
        <p className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-12">{subject}</p>
        
        <div className="bg-gray-50 rounded-3xl p-8 mb-10 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/5 rounded-full" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-yellow-500/5 rounded-full" />
          
          <div className="text-7xl font-black text-gray-900 mb-4 leading-none">
            {percentage}%
          </div>
          <div className="text-lg font-bold text-gray-500 mb-6">{getMessage()}</div>
          
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star 
                key={s} 
                className={`w-8 h-8 ${s <= (score/total)*5 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} 
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-12">
          <div className="bg-green-50 border border-green-100 p-5 rounded-2xl">
            <div className="text-3xl font-black text-green-600">{score}</div>
            <div className="text-xs font-bold uppercase text-green-700 opacity-70">Correct</div>
          </div>
          <div className="bg-red-50 border border-red-100 p-5 rounded-2xl">
            <div className="text-3xl font-black text-red-600">{total - score}</div>
            <div className="text-xs font-bold uppercase text-red-700 opacity-70">Incorrect</div>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all hover:bg-blue-700 shadow-xl shadow-blue-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          <RefreshCw className="w-6 h-6" />
          Create Another Quiz
        </button>
      </div>
    </motion.div>
  );
}
