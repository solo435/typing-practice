import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { ArrowLeft } from 'lucide-react';

const BasicsScreen: React.FC = () => {
  const { setScreen } = useAppStore();

  return (
    <div className="flex flex-col w-full h-full flex-1">
      <div className="flex items-center mb-8 shrink-0">
        <button 
          onClick={() => setScreen('Home')}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center text-gray-600 dark:text-gray-300 mr-4"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-4xl font-bold">Basics</h1>
      </div>

      <div className="flex-1 bg-[var(--color-surface)] dark:bg-[var(--color-surface-dark)] rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col animate-fade-in relative overflow-hidden">
        
        <div className="flex-1 flex flex-col items-center max-w-5xl mx-auto w-full">
          <h2 className="text-3xl font-bold mb-8 text-center w-full">Finger Placement</h2>
          
          {/* Image */}
          <div className="w-full max-w-4xl bg-gray-50 dark:bg-gray-800 rounded-2xl mb-8 flex items-center justify-center p-4 border border-gray-200 dark:border-gray-700">
            <img 
              src="/keyboard.png" 
              alt="Keyboard Finger Placement" 
              className="max-w-full h-auto rounded-xl shadow-sm object-contain max-h-[50vh]"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.innerHTML = '<span class="text-gray-400 font-mono text-center">Please save the image as "keyboard.png" inside the "public" folder of the project.</span>';
              }}
            />
          </div>

          <div className="text-xl md:text-2xl leading-relaxed text-gray-700 dark:text-gray-300 text-center max-w-4xl mx-auto">
            <p className="mb-4">
              <span className="font-semibold text-blue-600 dark:text-blue-400">Each finger is assigned a specific group of keys.</span>
            </p>
            <p className="mb-6 text-lg md:text-xl">
              The index fingers always rest on <strong className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">F</strong> and <strong className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">J</strong>. These keys usually have small bumps to help you find them without looking.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Your other fingers fall naturally onto the "Home Row" (A S D F for the left hand, J K L ; for the right). From this resting position, you reach up or down to type other keys, always returning your fingers to the home row. Keep your wrists hovering slightly and let your fingers do the stretching!
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BasicsScreen;
