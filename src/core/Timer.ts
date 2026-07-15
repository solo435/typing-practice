/**
 * Timer.ts
 * 
 * Responsibility: Manage time for a practice session.
 * Why it exists: React's setInterval within useEffect often leads to stale closures and complex state management.
 * By keeping the Timer as a pure class, we can control it predictably and test it easily without mounting components.
 * 
 * It supports both countdown (timer ON) and countup (timer OFF) modes.
 */
export type TimerCallback = (timeRemaining: number, timeElapsed: number) => void;
export type TimerCompleteCallback = () => void;

export class Timer {
    private intervalId: ReturnType<typeof setInterval> | null = null;
    private startTime: number = 0;
    private durationSeconds: number | null = null;
    public elapsedSeconds: number = 0;

    constructor(
        private onTick: TimerCallback,
        private onComplete: TimerCompleteCallback
    ) {}

    /**
     * Starts the timer.
     * @param durationSeconds If provided, timer counts down. If null, timer counts up indefinitely.
     */
    start(durationSeconds: number | null) {
        this.stop();
        this.durationSeconds = durationSeconds;
        this.elapsedSeconds = 0;
        this.startTime = Date.now();
        
        this.intervalId = setInterval(() => {
            this.elapsedSeconds = Math.floor((Date.now() - this.startTime) / 1000);
            
            if (this.durationSeconds !== null) {
                const remaining = Math.max(0, this.durationSeconds - this.elapsedSeconds);
                this.onTick(remaining, this.elapsedSeconds);
                
                if (remaining === 0) {
                    this.stop();
                    this.onComplete();
                }
            } else {
                this.onTick(0, this.elapsedSeconds); // 0 remaining implies infinite
            }
        }, 1000);
    }

    stop() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
    
    getElapsedSeconds(): number {
        return this.elapsedSeconds;
    }
}
