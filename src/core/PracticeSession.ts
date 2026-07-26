import { Timer } from './Timer';
import { TypingEngine, TypingStats } from './TypingEngine';

/**
 * PracticeSession.ts
 * 
 * Responsibility: Orchestrates the Timer and the TypingEngine. Represents the current state of a practice run.
 * Why it exists: Ties together time tracking and keystroke tracking. Provides a clean API for the UI to interact with.
 * The UI simply calls methods on this class (e.g. handleKeystroke) and reads the current state.
 */

export type SessionState = 'NotStarted' | 'InProgress' | 'Finished';

export class PracticeSession {
    public state: SessionState = 'NotStarted';
    public engine: TypingEngine;
    public timer: Timer;
    public isLoadingParagraph: boolean = false;
    
    // Config
    private durationSeconds: number | null; // null means infinite

    // Current metrics
    public currentStats: TypingStats = { wpm: 0, accuracy: 100, mistakes: 0, wordsTyped: 0, charactersTyped: 0 };
    public timeRemaining: number | null = null;
    public timeElapsed: number = 0;

    // Callbacks to update UI
    private onStateChange: () => void;
    private onParagraphComplete?: () => void;

    constructor(
        targetText: string, 
        durationSeconds: number | null, 
        onStateChange: () => void,
        onParagraphComplete?: () => void
    ) {
        this.durationSeconds = durationSeconds;
        this.timeRemaining = durationSeconds;
        this.onStateChange = onStateChange;
        this.onParagraphComplete = onParagraphComplete;

        this.engine = new TypingEngine(targetText);
        
        // Setup timer callbacks
        this.timer = new Timer(
            (remaining, elapsed) => this.handleTimerTick(remaining, elapsed),
            () => this.endSession() // Auto end when time is up
        );
    }

    /**
     * Starts the practice session.
     */
    start() {
        if (this.state !== 'NotStarted') return;
        
        this.state = 'InProgress';
        this.timer.start(this.durationSeconds);
        this.onStateChange();
    }

    /**
     * Processes a keystroke. If the session hasn't started, typing the first key starts it.
     */
    handleKeystroke(char: string) {
        if (this.state === 'Finished' || this.isLoadingParagraph) return;

        // Auto-start on first key press if not started
        if (this.state === 'NotStarted') {
            this.start();
        }

        this.engine.processInput(char);
        this.updateStats();

        // Check if paragraph is finished
        if (this.engine.isFinished()) {
            if (this.onParagraphComplete) {
                this.isLoadingParagraph = true;
                this.onStateChange(); // Notify loading state to UI if needed
                this.onParagraphComplete();
            } else {
                this.endSession();
            }
        } else {
            this.onStateChange();
        }
    }

    /**
     * Transitions the session to the next paragraph.
     */
    goToNextParagraph(newText: string) {
        if (this.state === 'Finished') return;
        this.engine.startNextParagraph(newText);
        this.isLoadingParagraph = false;
        this.updateStats();
        this.onStateChange();
    }

    /**
     * Ends the practice session manually or automatically.
     */
    endSession() {
        if (this.state === 'Finished') return;
        
        this.timer.stop();
        this.state = 'Finished';
        this.updateStats(); // Final update
        this.onStateChange();
    }

    private handleTimerTick(remaining: number, elapsed: number) {
        this.timeRemaining = this.durationSeconds !== null ? remaining : null;
        this.timeElapsed = elapsed;
        this.updateStats();
        this.onStateChange();
    }

    private updateStats() {
        this.currentStats = this.engine.calculateStats(this.timeElapsed);
    }
}
