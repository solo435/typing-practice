import { create } from 'zustand';
import { PracticeSession } from '../core/PracticeSession';
import { invoke } from '@tauri-apps/api/core';

export type AppScreen = 'Home' | 'Basics' | 'PracticeConfig' | 'LivePractice' | 'Result';
export type PracticeCategory = 'HomeRow' | 'TopRow' | 'BottomRow' | 'HomeTop' | 'HomeBottom' | 'Numbers' | 'FullKeyboard';

interface AppState {
    currentScreen: AppScreen;
    setScreen: (screen: AppScreen) => void;
    
    // Practice Configuration
    selectedCategory: PracticeCategory;
    setCategory: (cat: PracticeCategory) => void;
    timerEnabled: boolean;
    setTimerEnabled: (enabled: boolean) => void;
    selectedDurationMinutes: number;
    setDuration: (minutes: number) => void;
    
    // Practice Session
    session: PracticeSession | null;
    startSession: () => Promise<void>;
    endSessionManually: () => void;
    
    // Global Settings
    fontSize: number;
    setFontSize: (size: number) => void;
    settingsOpen: boolean;
    setSettingsOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
    currentScreen: 'Home',
    setScreen: (screen) => set({ currentScreen: screen }),
    
    selectedCategory: 'HomeRow',
    setCategory: (cat) => set({ selectedCategory: cat }),
    
    timerEnabled: true,
    setTimerEnabled: (enabled) => set({ timerEnabled: enabled }),
    
    selectedDurationMinutes: 1,
    setDuration: (minutes) => set({ selectedDurationMinutes: minutes }),
    
    session: null,
    
    startSession: async () => {
        const { selectedCategory, timerEnabled, selectedDurationMinutes } = get();
        let text = '';
        
        try {
            // Load paragraph from rust backend
            text = await invoke<string>('get_random_paragraph', { category: selectedCategory });
        } catch (error) {
            console.warn("Failed to load paragraph from Rust backend, falling back to static assets:", error);
            try {
                const response = await fetch(`/Paragraphs/${selectedCategory}.txt`);
                if (!response.ok) {
                    throw new Error(`Failed to fetch static file: ${response.statusText}`);
                }
                const content = await response.text();
                const paragraphs = content.split('\n').map(p => p.trim()).filter(p => p.length > 0);
                if (paragraphs.length === 0) {
                    throw new Error("Static file is empty");
                }
                
                // Sequentially rotate paragraphs similar to the Rust backend
                const sessionCountKey = `index_${selectedCategory}`;
                const currentIndex = parseInt(localStorage.getItem(sessionCountKey) || '0', 10);
                text = paragraphs[currentIndex % paragraphs.length];
                localStorage.setItem(sessionCountKey, String((currentIndex + 1) % paragraphs.length));
            } catch (fallbackError) {
                console.error("Fallback static fetch also failed:", fallbackError);
                // Last resort hardcoded fallback paragraphs
                const defaultFallback: Record<PracticeCategory, string> = {
                    HomeRow: "asdfg hjkl; asdfg hjkl; a s d f g h j k l ;",
                    TopRow: "qwertyuiop qwertyuiop q w e r t y u i o p",
                    BottomRow: "zxcvbnm,./ zxcvbnm,./ z x c v b n m , . /",
                    HomeTop: "asdfg hjkl; qwertyuiop a s d f g h j k l ; q w e r t y u i o p",
                    HomeBottom: "asdfg hjkl; zxcvbnm,./ a s d f g h j k l ; z x c v b n m , . /",
                    Numbers: "1234567890 1234567890 1 2 3 4 5 6 7 8 9 0",
                    FullKeyboard: "The quick brown fox jumps over the lazy dog."
                };
                text = defaultFallback[selectedCategory] || "The quick brown fox jumps over the lazy dog.";
            }
        }
        
        try {
            // Clean up text if needed (e.g. carriage returns)
            const cleanText = text.replace(/\r/g, '').trim();
            
            const durationSeconds = timerEnabled ? selectedDurationMinutes * 60 : null;
            
            const session = new PracticeSession(cleanText, durationSeconds, () => {
                // Force a re-render in Zustand when session updates internal state
                // This connects our pure business logic to React's reactivity
                set({ session: get().session });
                
                // If session is finished organically (timer run out or text typed), switch to result screen
                if (get().session?.state === 'Finished' && get().currentScreen === 'LivePractice') {
                    set({ currentScreen: 'Result' });
                }
            });
            
            set({ session, currentScreen: 'LivePractice' });
        } catch (error) {
            console.error("Failed to start session:", error);
            alert("Error initializing typing session.");
        }
    },
    
    endSessionManually: () => {
        const { session } = get();
        if (session) {
            session.endSession();
            set({ currentScreen: 'Result' });
        }
    },
    
    fontSize: 18,
    setFontSize: (size) => set({ fontSize: size }),
    settingsOpen: false,
    setSettingsOpen: (open) => set({ settingsOpen: open }),
}));
