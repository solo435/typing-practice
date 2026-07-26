import React, { useEffect, useRef } from 'react';
import { useAppStore } from '../store/useAppStore';

const LivePracticeScreen: React.FC = () => {
  const { session, endSessionManually, timerEnabled } = useAppStore();
  
  // A hidden input to capture keystrokes reliably, especially on mobile/touch interfaces if they ever run this
  // But for desktop, listening to window is also fine. We'll use a hidden input focused.
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus the hidden input when the component mounts
    inputRef.current?.focus();
    
    const handleGlobalClick = () => {
      inputRef.current?.focus();
    };
    
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  if (!session) return null;

  const { wpm, accuracy, mistakes, wordsTyped, charactersTyped } = session.currentStats;
  
  // Format timer
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const timeDisplay = timerEnabled 
    ? (session.timeRemaining !== null ? formatTime(session.timeRemaining) : '0:00')
    : formatTime(session.timeElapsed);

  const characterStatuses = session.engine.getCharacterStatuses();
  const targetText = (session.engine as any).targetText as string; // Accessing private for rendering only
  
  // Helper to render text with colors
  const renderText = () => {
    return targetText.split('').map((char, index) => {
      const status = characterStatuses[index];
      let colorClass = 'text-gray-400 dark:text-gray-600'; // pending
      let bgClass = '';
      
      if (status === 'correct') {
        colorClass = 'text-gray-900 dark:text-gray-100';
      } else if (status === 'incorrect') {
        colorClass = 'text-red-500 bg-red-100 dark:bg-red-900/30';
      }

      // Add a cursor to the current pending character
      if (status === 'pending' && (index === 0 || characterStatuses[index - 1] !== 'pending')) {
        bgClass = 'border-b-2 border-blue-500 animate-pulse';
      }

      return (
        <span key={index} className={`${colorClass} ${bgClass} transition-colors`}>
          {char}
        </span>
      );
    });
  };

  return (
    <div className="flex flex-col md:flex-row w-full max-w-7xl mx-auto h-full flex-1 gap-8">
      
      {/* Hidden input to capture typing */}
      <input 
        ref={inputRef}
        className="opacity-0 absolute -top-[999px]"
        onChange={() => {}} // dummy
        onKeyDown={(e) => {
          // Prevent default scrolling for space
          if (e.key === ' ') e.preventDefault();
          
          if (e.key.length === 1 || e.key === 'Backspace') {
             session.handleKeystroke(e.key);
          }
        }}
        autoFocus
      />

      {/* Main Practice Area */}
      <div className="flex-1 flex flex-col h-full bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 animate-fade-in relative">
        <div className="flex-1">
          {session.state === 'NotStarted' && (
            <div className="absolute top-8 right-8 inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 text-sm font-semibold rounded-full animate-bounce">
              Start typing to begin
            </div>
          )}

          {session.isLoadingParagraph && (
            <div className="absolute top-8 right-8 inline-flex items-center gap-2 px-3 py-1 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300 text-sm font-semibold rounded-full animate-pulse">
              Loading next paragraph...
            </div>
          )}

          {/* Paragraph Display */}
          <div className="text-2xl md:text-3xl leading-relaxed font-mono tracking-wide mt-12 mb-8 select-none">
            {renderText()}
          </div>
        </div>
        
        {/* End Practice Button */}
        <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800">
          <button 
            onClick={endSessionManually}
            className="w-full py-4 rounded-xl bg-red-50 text-red-600 font-bold hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 transition-colors"
          >
            END PRACTICE
          </button>
        </div>
      </div>

      {/* Statistics Sidebar */}
      <div className="w-full md:w-80 flex flex-col gap-4 animate-slide-in-right">
        
        <div className="bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 text-center">
          <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Time</div>
          <div className={`text-5xl font-extrabold font-mono ${timerEnabled && session.timeRemaining !== null && session.timeRemaining <= 10 && session.state === 'InProgress' ? 'text-red-500 animate-pulse' : ''}`}>
            {timeDisplay}
          </div>
        </div>

        <div className="bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex justify-between items-center">
          <div className="text-left">
            <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">WPM</div>
            <div className="text-4xl font-extrabold text-blue-600 dark:text-blue-400">{wpm}</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Accuracy</div>
            <div className="text-4xl font-extrabold text-green-600 dark:text-green-400">{accuracy}%</div>
          </div>
        </div>

        <div className="bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-800">
            <span className="text-gray-500 font-medium">Mistakes</span>
            <span className="font-bold text-red-500">{mistakes}</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-800">
            <span className="text-gray-500 font-medium">Words</span>
            <span className="font-bold">{wordsTyped}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 font-medium">Characters</span>
            <span className="font-bold">{charactersTyped}</span>
          </div>
        </div>

      </div>

    </div>
  );
};

export default LivePracticeScreen;
