/**
 * Date-seeded shuffle for deterministic card order
 * Uses the current date string as a seed so both players
 * get the same shuffle on the same day
 */

// Simple seeded random number generator (mulberry32)
function seededRandom(seed: number): () => number {
    return function () {
        let t = seed += 0x6D2B79F5;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}

// Convert string to numeric seed
function stringToSeed(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
}

/**
 * Fisher-Yates shuffle with date-based seed
 * @param array Array to shuffle
 * @param dateSeed Optional date string (defaults to today)
 * @returns New shuffled array
 */
export function shuffleWithSeed<T>(array: T[], dateSeed?: string): T[] {
    const seed = dateSeed || new Date().toDateString();
    const random = seededRandom(stringToSeed(seed));

    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

/**
 * Pick a random starting player (0 or 1) based on date seed
 */
export function pickRandomPlayer(dateSeed?: string): 0 | 1 {
    const seed = dateSeed || new Date().toDateString();
    const random = seededRandom(stringToSeed(seed + '_player'));
    return random() < 0.5 ? 0 : 1;
}
