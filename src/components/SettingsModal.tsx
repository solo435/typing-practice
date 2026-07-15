import React, { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { X } from 'lucide-react';

const SettingsModal: React.FC = () => {
  const { settingsOpen, setSettingsOpen, fontSize, setFontSize } = useAppStore();

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && settingsOpen) {
        setSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [settingsOpen, setSettingsOpen]);

  if (!settingsOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] p-8 rounded-2xl shadow-2xl w-full max-w-md relative">
        <button 
          onClick={() => setSettingsOpen(false)}
          className="absolute top-4 right-4 p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        
        <h2 className="text-2xl font-bold mb-6">Settings</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Font Size ({fontSize}px)
            </label>
            <input 
              type="range" 
              min="14" 
              max="32" 
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Theme
            </label>
            <p className="text-sm text-gray-500">
              Theme automatically matches your Windows system preferences.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
          <button 
            onClick={() => setSettingsOpen(false)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
