import { useAppStore } from './store/useAppStore';
import { Settings } from 'lucide-react';
import HomeScreen from './pages/HomeScreen';
import BasicsScreen from './pages/BasicsScreen';
import PracticeConfigScreen from './pages/PracticeConfigScreen';
import LivePracticeScreen from './pages/LivePracticeScreen';
import ResultScreen from './pages/ResultScreen';
import SettingsModal from './components/SettingsModal';
import './App.css';

function App() {
  const { currentScreen, setSettingsOpen, fontSize } = useAppStore();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Home':
        return <HomeScreen />;
      case 'Basics':
        return <BasicsScreen />;
      case 'PracticeConfig':
        return <PracticeConfigScreen />;
      case 'LivePractice':
        return <LivePracticeScreen />;
      case 'Result':
        return <ResultScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-300 relative overflow-hidden font-sans" style={{ fontSize: `${fontSize}px` }}>
      
      {/* Top right settings icon */}
      <button 
        onClick={() => setSettingsOpen(true)}
        className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors z-10 cursor-pointer"
        aria-label="Settings"
      >
        <Settings className="w-6 h-6 text-gray-600 dark:text-gray-300" />
      </button>

      {/* Main Content Area */}
      <main className="flex-1 w-full h-full p-8 md:p-12 flex flex-col relative z-0">
        <div className="w-full h-full flex flex-col animate-fade-in">
            {renderScreen()}
        </div>
      </main>

      <SettingsModal />
    </div>
  );
}

export default App;
