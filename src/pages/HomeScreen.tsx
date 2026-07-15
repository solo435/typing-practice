import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { Keyboard, Activity } from 'lucide-react';

const HomeScreen: React.FC = () => {
  const { setScreen } = useAppStore();

  return (
    <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
      <h1 className="text-4xl md:text-6xl font-extrabold mb-2 tracking-tight">
        Typing <span className="text-blue-500">Practice</span>
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-16 text-xl">Master touch typing. No distractions.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl px-4">
        
        {/* Basics Card */}
        <button 
          onClick={() => setScreen('Basics')}
          className="group relative flex flex-col items-center justify-center p-12 rounded-3xl bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(59,130,246,0.15)] border border-gray-100 dark:border-gray-800 transition-all duration-300 hover:-translate-y-2 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent dark:from-blue-900/20 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="w-20 h-20 rounded-2xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300 z-10">
            <Keyboard size={40} strokeWidth={1.5} />
          </div>
          <h2 className="text-3xl font-bold mb-3 z-10">Basics</h2>
          <p className="text-gray-500 dark:text-gray-400 text-center z-10 text-lg">
            Learn proper finger placement and fundamental techniques.
          </p>
        </button>

        {/* Practice Card */}
        <button 
          onClick={() => setScreen('PracticeConfig')}
          className="group relative flex flex-col items-center justify-center p-12 rounded-3xl bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(16,185,129,0.15)] border border-gray-100 dark:border-gray-800 transition-all duration-300 hover:-translate-y-2 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-transparent dark:from-green-900/20 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="w-20 h-20 rounded-2xl bg-green-100 dark:bg-green-900/50 flex items-center justify-center mb-6 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300 z-10">
            <Activity size={40} strokeWidth={1.5} />
          </div>
          <h2 className="text-3xl font-bold mb-3 z-10">Practice</h2>
          <p className="text-gray-500 dark:text-gray-400 text-center z-10 text-lg">
            Test your speed and accuracy with customizable drills.
          </p>
        </button>

      </div>
    </div>
  );
};

export default HomeScreen;
