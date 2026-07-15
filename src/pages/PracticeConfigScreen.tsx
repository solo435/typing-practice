import React, { useState } from 'react';
import { useAppStore, PracticeCategory } from '../store/useAppStore';
import { ArrowLeft, Play, Timer, AlignLeft } from 'lucide-react';

const categories: { id: PracticeCategory; label: string; desc: string }[] = [
  { id: 'HomeRow', label: 'Home Row', desc: 'A S D F J K L ;' },
  { id: 'TopRow', label: 'Top Row', desc: 'Q W E R U I O P' },
  { id: 'BottomRow', label: 'Bottom Row', desc: 'Z X C V N M , .' },
  { id: 'HomeTop', label: 'Home + Top', desc: 'Combine first two rows' },
  { id: 'HomeBottom', label: 'Home + Bottom', desc: 'Combine Home and Bottom' },
  { id: 'Numbers', label: 'Numbers', desc: '1 2 3 4 5 6 7 8 9 0' },
  { id: 'FullKeyboard', label: 'Full Keyboard', desc: 'All characters & real words' },
];

const PracticeConfigScreen: React.FC = () => {
  const { 
    setScreen, 
    selectedCategory, setCategory, 
    timerEnabled, setTimerEnabled, 
    selectedDurationMinutes, setDuration,
    startSession
  } = useAppStore();

  const [isStarting, setIsStarting] = useState(false);

  const handleStart = async () => {
    setIsStarting(true);
    await startSession();
    setIsStarting(false);
  };

  return (
    <div className="flex flex-col w-full max-w-7xl mx-auto h-full flex-1 py-4">
      <div className="flex items-center mb-6 shrink-0">
        <button 
          onClick={() => setScreen('Home')}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center text-gray-600 dark:text-gray-300 mr-4"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-4xl font-bold">Configure Practice</h1>
      </div>

      <div className="bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col justify-between flex-1 animate-fade-in">
        
        {/* Category Selection */}
        <section className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-lg">
              <AlignLeft size={20} />
            </div>
            <h2 className="text-2xl font-bold">Practice Type</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`text-left p-4 rounded-xl border-2 transition-all ${
                  selectedCategory === cat.id
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-transparent bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <div className={`font-semibold text-lg ${selectedCategory === cat.id ? 'text-blue-700 dark:text-blue-400' : ''}`}>
                  {cat.label}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{cat.desc}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Timer Selection */}
        <section className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 rounded-lg">
              <Timer size={20} />
            </div>
            <h2 className="text-xl font-bold">Timer</h2>
          </div>

          <div className="flex gap-4 mb-4">
            <button
              onClick={() => setTimerEnabled(true)}
              className={`flex-1 py-3 font-semibold rounded-xl border-2 transition-all ${
                timerEnabled ? 'border-green-500 text-green-700 bg-green-50 dark:bg-green-900/20 dark:text-green-400' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              ON
            </button>
            <button
              onClick={() => setTimerEnabled(false)}
              className={`flex-1 py-3 font-semibold rounded-xl border-2 transition-all ${
                !timerEnabled ? 'border-green-500 text-green-700 bg-green-50 dark:bg-green-900/20 dark:text-green-400' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              OFF
            </button>
          </div>

          {timerEnabled && (
            <div className="flex flex-wrap gap-3 animate-fade-in">
              {[1, 3, 5, 10, 15].map((min) => (
                <button
                  key={min}
                  onClick={() => setDuration(min)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedDurationMinutes === min
                      ? 'bg-gray-800 text-white dark:bg-gray-200 dark:text-gray-900'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  {min} min
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Start Button */}
        <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
          <button
            onClick={handleStart}
            disabled={isStarting}
            className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-blue-600 text-white font-bold text-xl hover:bg-blue-700 hover:shadow-lg hover:-translate-y-1 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isStarting ? (
              <span className="animate-pulse">Loading Paragraph...</span>
            ) : (
              <>
                <Play fill="currentColor" size={24} />
                START PRACTICE
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

export default PracticeConfigScreen;
