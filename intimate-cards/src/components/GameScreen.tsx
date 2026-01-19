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
        <div className="flex flex-col min-h-screen px-4 py-6 md:py-8">
            {/* Header */}
            <header className="flex items-center justify-between mb-6 md:mb-8">
                <button
                    onClick={onNewGame}
                    className="text-felt-text hover:text-white text-sm transition-colors"
                >
                    New Game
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
                        className={`transition-all duration-500 ${showDeck ? 'opacity-100 scale-100' : 'opacity-0 scale-95 absolute'}`}
                    >
                        {showDeck && (
                            <Deck
                                cardsRemaining={cardsRemaining}
                                totalCards={totalCards}
                                onDraw={onDraw}
                                disabled={isDrawing || isCardRevealed}
                            />
                        )}
                    </div>

                    {/* Card Display */}
                    <div
                        className={`transition-all duration-500 ${showCard ? 'opacity-100 scale-100' : 'opacity-0 scale-95 absolute'}`}
                    >
                        {showCard && (
                            <Card
                                card={currentCard}
                                isFlipped={isCardRevealed}
                                isDrawing={isDrawing}
                                otherPlayerName={otherPlayerName}
                            />
                        )}
                    </div>
                </div>

                {/* Next Card Button */}
                <div className="h-16">
                    {showNextButton && (
                        <button
                            onClick={onNext}
                            className="px-8 py-3 bg-gold text-felt-dark font-semibold rounded-lg
                         hover:bg-gold-light transition-all duration-200
                         focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 
                         focus:ring-offset-felt animate-fade-in"
                        >
                            Next Card
                        </button>
                    )}
                </div>
            </main>

            {/* Footer hint */}
            <footer className="text-center py-4">
                <p className="text-felt-text/50 text-xs">
                    Discuss your answers out loud
                </p>
            </footer>
        </div>
    );
}
