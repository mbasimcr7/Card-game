'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, DECK } from '@/data/cards';
import { shuffleWithSeed, pickRandomPlayer } from '@/lib/shuffle';

export type GamePhase = 'setup' | 'playing' | 'ended';

export interface GameState {
    phase: GamePhase;
    playerNames: [string, string];
    currentPlayer: 0 | 1;
    deckOrder: number[];    // Shuffled card IDs
    currentCardIndex: number;
    currentCard: Card | null;
    isCardRevealed: boolean;
    isDrawing: boolean;
}

const STORAGE_KEY = 'intimate-cards-game-state';

const initialState: GameState = {
    phase: 'setup',
    playerNames: ['', ''],
    currentPlayer: 0,
    deckOrder: [],
    currentCardIndex: -1,
    currentCard: null,
    isCardRevealed: false,
    isDrawing: false,
};

function getStoredState(): GameState | null {
    if (typeof window === 'undefined') return null;

    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return null;

        const parsed = JSON.parse(stored);
        // Check if same day (for deck consistency)
        const today = new Date().toDateString();
        if (parsed.createdAt !== today) {
            localStorage.removeItem(STORAGE_KEY);
            return null;
        }

        return parsed.gameState;
    } catch {
        return null;
    }
}

function saveState(state: GameState): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            gameState: state,
            createdAt: new Date().toDateString(),
        }));
    } catch {
        // Storage full or unavailable
    }
}

function clearState(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
}

export function useGameState() {
    const [state, setState] = useState<GameState>(initialState);
    const [isHydrated, setIsHydrated] = useState(false);

    // Hydrate from localStorage on mount
    useEffect(() => {
        const stored = getStoredState();
        if (stored) {
            setState(stored);
        }
        setIsHydrated(true);
    }, []);

    // Persist state changes
    useEffect(() => {
        if (isHydrated && state.phase !== 'setup') {
            saveState(state);
        }
    }, [state, isHydrated]);

    // Start game with player names
    const startGame = useCallback((player1: string, player2: string) => {
        const dateSeed = new Date().toDateString();
        const shuffledIds = shuffleWithSeed(DECK.map(c => c.id), dateSeed);
        const startingPlayer = pickRandomPlayer(dateSeed);

        const newState: GameState = {
            phase: 'playing',
            playerNames: [player1.trim(), player2.trim()],
            currentPlayer: startingPlayer,
            deckOrder: shuffledIds,
            currentCardIndex: -1,
            currentCard: null,
            isCardRevealed: false,
            isDrawing: false,
        };

        setState(newState);
        saveState(newState);
    }, []);

    // Draw a card from the deck
    const drawCard = useCallback(() => {
        if (state.isDrawing || state.isCardRevealed) return;

        const nextIndex = state.currentCardIndex + 1;
        if (nextIndex >= state.deckOrder.length) {
            setState(prev => ({ ...prev, phase: 'ended' }));
            return;
        }

        const cardId = state.deckOrder[nextIndex];
        const card = DECK.find(c => c.id === cardId);

        if (!card) return;

        setState(prev => ({
            ...prev,
            isDrawing: true,
            currentCardIndex: nextIndex,
            currentCard: card,
        }));

        // After animation completes, reveal the card
        setTimeout(() => {
            setState(prev => ({
                ...prev,
                isDrawing: false,
                isCardRevealed: true,
            }));
        }, 800); // Match animation duration
    }, [state.isDrawing, state.isCardRevealed, state.currentCardIndex, state.deckOrder]);

    // Move to next turn
    const nextCard = useCallback(() => {
        if (!state.isCardRevealed) return;

        // Check if this was the last card
        if (state.currentCardIndex + 1 >= state.deckOrder.length) {
            setState(prev => ({ ...prev, phase: 'ended' }));
            return;
        }

        setState(prev => ({
            ...prev,
            currentPlayer: prev.currentPlayer === 0 ? 1 : 0,
            currentCard: null,
            isCardRevealed: false,
        }));
    }, [state.isCardRevealed, state.currentCardIndex, state.deckOrder.length]);

    // Play again with same players (reshuffle)
    const playAgain = useCallback(() => {
        const dateSeed = new Date().toDateString() + '_replay_' + Date.now();
        const shuffledIds = shuffleWithSeed(DECK.map(c => c.id), dateSeed);
        const startingPlayer = pickRandomPlayer(dateSeed);

        const newState: GameState = {
            phase: 'playing',
            playerNames: state.playerNames,
            currentPlayer: startingPlayer,
            deckOrder: shuffledIds,
            currentCardIndex: -1,
            currentCard: null,
            isCardRevealed: false,
            isDrawing: false,
        };

        setState(newState);
        saveState(newState);
    }, [state.playerNames]);

    // Full reset
    const newGame = useCallback(() => {
        clearState();
        setState(initialState);
    }, []);

    // Computed values
    const totalCards = DECK.length;
    const cardsDrawn = state.currentCardIndex + 1;
    const cardsRemaining = totalCards - cardsDrawn;
    const otherPlayer = state.currentPlayer === 0 ? 1 : 0;
    const otherPlayerName = state.playerNames[otherPlayer];
    const currentPlayerName = state.playerNames[state.currentPlayer];

    return {
        ...state,
        isHydrated,
        totalCards,
        cardsDrawn,
        cardsRemaining,
        otherPlayerName,
        currentPlayerName,
        startGame,
        drawCard,
        nextCard,
        playAgain,
        newGame,
    };
}
