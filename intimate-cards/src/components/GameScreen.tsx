'use client';

import Card from './Card';
import Deck from './Deck';
import TurnIndicator from './TurnIndicator';
import ProgressIndicator from './ProgressIndicator';
import { Card as CardType } from '@/data/cards';

interface GameScreenProps {
    currentCard: CardType | null;
    currentPlayerName: string;
    otherPlayerName: string;
    cardsRemaining: number;
    cardsDrawn: number;
    totalCards: number;
    isCardRevealed: boolean;
    isDrawing: boolean;
    onDraw: () => void;
    onNext: () => void;
    onNewGame: () => void;
}

export default function GameScreen({
    currentCard,
    currentPlayerName,
    otherPlayerName,
    cardsRemaining,
    cardsDrawn,
    totalCards,
    isCardRevealed,
    isDrawing,
    onDraw,
    onNext,
    onNewGame,
}: GameScreenProps) {
    const showDeck = !currentCard && !isDrawing;
    const showCard = currentCard || isDrawing;
    const showNextButton = isCardRevealed && !isDrawing;

    return (
        <div className="flex flex-col min-h-screen px-4 py-6 md:py-8 screen-enter">
            {/* Header */}
            <header className="flex items-center justify-between mb-6 md:mb-8">
                <button
                    onClick={onNewGame}
                    className="text-felt-text hover:text-white text-sm transition-colors duration-200
                     btn-press px-3 py-1.5 rounded-lg hover:bg-felt-dark/50"
                >
                    ← New Game
                </button>
                <ProgressIndicator current={cardsDrawn} total={totalCards} />
            </header>

            {/* Main Game Area */}
            <main className="flex-1 flex flex-col items-center justify-center gap-8">
                {/* Turn Indicator */}
                <TurnIndicator
                    currentPlayerName={currentPlayerName}
                    isCardRevealed={isCardRevealed}
                />

                {/* Card / Deck Area */}
                <div className="relative flex items-center justify-center min-h-[480px] md:min-h-[520px]">
                    {/* Deck */}
                    <div
                        className={`transition-all duration-500 ease-out
                       ${showDeck ? 'opacity-100 scale-100' : 'opacity-0 scale-90 absolute pointer-events-none'}`}
                    >
                        <Deck
                            cardsRemaining={cardsRemaining}
                            totalCards={totalCards}
                            onDraw={onDraw}
                            disabled={isDrawing || isCardRevealed}
                            isPlayerTurn={showDeck}
                        />
                    </div>

                    {/* Card Display */}
                    <div
                        className={`transition-all duration-500 ease-out
                       ${showCard ? 'opacity-100 scale-100' : 'opacity-0 scale-90 absolute pointer-events-none'}`}
                    >
                        <Card
                            card={currentCard}
                            isFlipped={isCardRevealed}
                            isDrawing={isDrawing}
                            otherPlayerName={otherPlayerName}
                        />
                    </div>
                </div>

                {/* Next Card Button */}
                <div className="h-16 flex items-center">
                    {showNextButton && (
                        <button
                            onClick={onNext}
                            className="px-10 py-3.5 bg-gold text-felt-dark font-bold rounded-xl
                         text-lg btn-primary animate-fade-in
                         focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 
                         focus:ring-offset-felt"
                        >
                            Next Card →
                        </button>
                    )}
                </div>
            </main>

            {/* Footer hint */}
            <footer className="text-center py-4">
                <p className="text-felt-text/40 text-xs tracking-wide">
                    Answer out loud together
                </p>
            </footer>
        </div>
    );
}
