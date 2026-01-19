'use client';

import { Card as CardType, getCardType, getCardDisplayText } from '@/data/cards';

interface CardProps {
    card: CardType | null;
    isFlipped: boolean;
    isDrawing: boolean;
    otherPlayerName: string;
}

export default function Card({ card, isFlipped, isDrawing, otherPlayerName }: CardProps) {
    const cardType = card ? getCardType(card.text) : 'other';
    const displayText = card ? getCardDisplayText(card.text) : '';

    return (
        <div className="card-perspective w-[320px] h-[450px] md:w-[340px] md:h-[480px]">
            <div
                className={`card-inner relative w-full h-full transition-transform duration-700 ease-out
                    ${isFlipped ? 'card-flipped' : ''}
                    ${isDrawing ? 'card-drawing' : ''}`}
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Card Back */}
                <div
                    className="card-face card-back absolute inset-0 rounded-2xl 
                     bg-gradient-to-br from-felt-dark to-[#0a3129] 
                     border-2 border-felt-border shadow-card
                     flex items-center justify-center"
                    style={{ backfaceVisibility: 'hidden' }}
                >
                    <div className="w-[85%] h-[85%] rounded-xl border border-felt-border/30
                          flex items-center justify-center">
                        <div className="text-center">
                            <div className="text-gold text-4xl font-serif mb-2">♠ ♥</div>
                            <div className="text-felt-text/50 text-sm tracking-widest uppercase">
                                Intimate Cards
                            </div>
                            <div className="text-gold text-4xl font-serif mt-2">♦ ♣</div>
                        </div>
                    </div>
                </div>

                {/* Card Front */}
                <div
                    className="card-face card-front absolute inset-0 rounded-2xl 
                     bg-white shadow-card-front
                     flex flex-col p-6"
                    style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)'
                    }}
                >
                    {/* Card Type Badge */}
                    <div className="flex justify-end mb-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium
                            ${cardType === 'both'
                                ? 'bg-purple-100 text-purple-700'
                                : 'bg-amber-100 text-amber-700'}`}>
                            {cardType === 'both' ? 'Both answer' : `For ${otherPlayerName}`}
                        </span>
                    </div>

                    {/* Card Content */}
                    <div className="flex-1 flex items-center justify-center px-2">
                        <p className="font-serif text-xl md:text-2xl text-gray-800 text-center leading-relaxed">
                            {displayText}
                        </p>
                    </div>

                    {/* Decorative Footer */}
                    <div className="flex justify-center mt-4">
                        <div className="w-12 h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent rounded-full" />
                    </div>
                </div>
            </div>
        </div>
    );
}
