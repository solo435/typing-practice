import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { RotateCcw, Home, Award, Target, AlertTriangle, Clock } from 'lucide-react';

const ResultScreen: React.FC = () => {
  const { session, setScreen, startSession } = useAppStore();

  if (!session) return null;

  const { wpm, accuracy, mistakes, wordsTyped, charactersTyped } = session.currentStats;
  const timeElapsed = session.timeElapsed;

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handlePracticeAgain = async () => {
    // startSession will automatically pick a new random paragraph and reset everything
    await startSession();
  };

  return (
    <div className="flex flex-col items-center justify-center flex-1 w-full max-w-5xl mx-auto py-8">
      
      <div className="text-center mb-10 animate-fade-in">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400 rounded-full mb-4">
          <Award size={40} />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-2 tracking-tight">Session Complete!</h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg">Here's how you did.</p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full mb-10 animate-slide-in-up">
        
        <div className="bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 text-center flex flex-col items-center justify-center transition-transform hover:-translate-y-1">
          <div className="text-blue-500 mb-2"><Award size={28} /></div>
          <div className="text-4xl md:text-5xl font-extrabold text-blue-600 dark:text-blue-400 mb-1">{wpm}</div>
          <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Final WPM</div>
        </div>

        <div className="bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 text-center flex flex-col items-center justify-center transition-transform hover:-translate-y-1">
          <div className="text-green-500 mb-2"><Target size={28} /></div>
          <div className="text-4xl md:text-5xl font-extrabold text-green-600 dark:text-green-400 mb-1">{accuracy}%</div>
          <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Accuracy</div>
        </div>

        <div className="bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 text-center flex flex-col items-center justify-center transition-transform hover:-translate-y-1">
          <div className="text-red-500 mb-2"><AlertTriangle size={28} /></div>
          <div className="text-4xl md:text-5xl font-extrabold text-red-500 dark:text-red-400 mb-1">{mistakes}</div>
          <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Mistakes</div>
        </div>

        <div className="bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 text-center flex flex-col items-center justify-center transition-transform hover:-translate-y-1">
          <div className="text-purple-500 mb-2"><Clock size={28} /></div>
          <div className="text-4xl md:text-5xl font-extrabold text-purple-600 dark:text-purple-400 mb-1 font-mono">{formatTime(timeElapsed)}</div>
          <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Time</div>
        </div>

      </div>

      {/* Secondary Stats */}
      <div className="bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] px-8 py-4 rounded-full shadow-sm border border-gray-100 dark:border-gray-800 flex gap-12 mb-12 animate-fade-in text-gray-600 dark:text-gray-300">
        <div><span className="font-bold text-gray-900 dark:text-white mr-2">{wordsTyped}</span>Words</div>
        <div><span className="font-bold text-gray-900 dark:text-white mr-2">{charactersTyped}</span>Characters</div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md animate-fade-in">
        <button 
          onClick={handlePracticeAgain}
          className="flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 hover:shadow-lg hover:-translate-y-1 transition-all"
        >
          <RotateCcw size={20} />
          Practice Again
        </button>
        <button 
          onClick={() => setScreen('Home')}
          className="flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] text-gray-700 dark:text-gray-200 font-bold border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
        >
          <Home size={20} />
          Back to Home
        </button>
      </div>

    </div>
  );
};

export default ResultScreen;
