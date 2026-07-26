/**
 * TypingEngine.ts
 * 
 * Responsibility: Tracks keystrokes, compares them against the target paragraph, and calculates WPM, accuracy, and mistakes.
 * Why it exists: Calculating WPM is pure math based on characters typed and time elapsed.
 * Keeping this logic decoupled means we can easily unit test it, and the UI just reflects its output.
 */

export interface TypingStats {
    wpm: number;
    accuracy: number;
    mistakes: number;
    wordsTyped: number;
    charactersTyped: number;
}

export class TypingEngine {
    private targetText: string;
    private typedCharacters: string[] = []; // Stores the actual characters typed
    private mistakes: number = 0;
    private accumulatedCharactersTyped: number = 0;
    private accumulatedMistakes: number = 0;

    constructor(targetText: string) {
        this.targetText = targetText;
    }

    /**
     * Process a new character input.
     * Backspace removes the last character.
     * @param char The character typed, or 'Backspace'
     */
    processInput(char: string) {
        if (char === 'Backspace') {
            if (this.typedCharacters.length > 0) {
                this.typedCharacters.pop();
            }
            return;
        }

        // Only accept single characters (ignore Shift, Control, etc.)
        if (char.length !== 1) return;
        
        // Prevent typing beyond the target length
        if (this.typedCharacters.length >= this.targetText.length) return;

        const expectedChar = this.targetText[this.typedCharacters.length];
        if (char !== expectedChar) {
            this.mistakes++;
        }
        
        this.typedCharacters.push(char);
    }

    /**
     * Resets the engine with a new paragraph
     */
    reset(newTargetText: string) {
        this.targetText = newTargetText;
        this.typedCharacters = [];
        this.mistakes = 0;
    }

    /**
     * Shifts to the next paragraph, accumulating the current paragraph's statistics.
     */
    startNextParagraph(newTargetText: string) {
        this.accumulatedCharactersTyped += this.typedCharacters.length;
        this.accumulatedMistakes += this.mistakes;
        this.targetText = newTargetText;
        this.typedCharacters = [];
        this.mistakes = 0;
    }

    /**
     * Returns an array mapping each character in the target text to its current status:
     * 'correct', 'incorrect', or 'pending'
     */
    getCharacterStatuses(): ('correct' | 'incorrect' | 'pending')[] {
        return this.targetText.split('').map((char, index) => {
            if (index >= this.typedCharacters.length) return 'pending';
            return this.typedCharacters[index] === char ? 'correct' : 'incorrect';
        });
    }

    /**
     * Checks if the user has reached the end of the paragraph
     */
    isFinished(): boolean {
        return this.typedCharacters.length >= this.targetText.length;
    }

    /**
     * Calculates the current statistics
     * Standard WPM calculation assumes 5 characters = 1 word.
     */
    calculateStats(elapsedSeconds: number): TypingStats {
        const totalTyped = this.accumulatedCharactersTyped + this.typedCharacters.length;
        
        // If nothing typed yet, return zeros
        if (totalTyped === 0) {
            return { wpm: 0, accuracy: 100, mistakes: 0, wordsTyped: 0, charactersTyped: 0 };
        }

        // Standard typing test formula: (Total characters / 5) / (Time in minutes)
        // We use Math.max(elapsedSeconds, 1) to avoid Infinity/NaN in the first second
        const minutes = Math.max(elapsedSeconds, 1) / 60;
        
        // WPM usually counts only correctly typed characters, or total minus mistakes.
        // Let's use the gross WPM for simplicity, but we can subtract uncorrected errors.
        // Let's calculate standard Net WPM: (Total Chars / 5) - (Uncorrected Errors / Time)
        // For simplicity in practice mode, we'll calculate Gross WPM.
        const grossWPM = (totalTyped / 5) / minutes;
        
        // Accuracy = (Total - Mistakes) / Total
        // Note: this.mistakes tracks total mistakes ever made, even if backspaced.
        // This is a strict accuracy measure.
        const totalMistakes = this.accumulatedMistakes + this.mistakes;
        let accuracy = ((totalTyped - totalMistakes) / totalTyped) * 100;
        // Clamp accuracy between 0 and 100
        accuracy = Math.max(0, Math.min(100, accuracy));

        // Calculate approximate words typed based on spaces typed correctly, or simply chars / 5.
        // Standard definition is total chars / 5.
        const wordsTyped = Math.floor(totalTyped / 5);

        return {
            wpm: Math.floor(grossWPM),
            accuracy: Math.floor(accuracy),
            mistakes: totalMistakes,
            wordsTyped,
            charactersTyped: totalTyped
        };
    }

    getTypedText(): string {
        return this.typedCharacters.join('');
    }
}
