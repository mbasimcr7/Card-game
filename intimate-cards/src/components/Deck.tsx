'use client';

interface DeckProps {
    cardsRemaining: number;
    totalCards: number;
    onDraw: () => void;
    disabled: boolean;
    isPlayerTurn: boolean;
}

export default function Deck({ cardsRemaining, totalCards, onDraw, disabled, isPlayerTurn }: DeckProps) {
    // Calculate visual stack height based on remaining cards
    const stackOffset = Math.min(cardsRemaining, 6); // Max 6 visible layers
    const canDraw = !disabled && cardsRemaining > 0;

    return (
        <button
            onClick={onDraw}
            disabled={!canDraw}
            className={`relative group focus:outline-none disabled:cursor-not-allowed
                  ${canDraw && isPlayerTurn ? 'deck-hint' : ''}`}
            aria-label={`Draw card. ${cardsRemaining} cards remaining`}
        >
            {/* Stacked cards effect */}
            {Array.from({ length: stackOffset }).map((_, i) => (
                <div
                    key={i}
                    className="absolute rounded-xl bg-gradient-to-br from-felt-dark to-[#0a3129] 
                     border border-felt-border/40 w-20 h-28 md:w-24 md:h-32"
                    style={{
                        transform: `translateY(${-i * 2}px) translateX(${i * 0.5}px) rotate(${i * 0.3}deg)`,
                        zIndex: i,
                        opacity: 1 - (i * 0.1),
                    }}
                />
            ))}

            {/* Top card (interactive) */}
            <div
                className={`relative rounded-xl bg-gradient-to-br from-felt-dark to-[#0a3129] 
                   border-2 w-20 h-28 md:w-24 md:h-32
                   flex flex-col items-center justify-center
                   transition-all duration-300 ease-out
                   ${canDraw
                        ? 'border-felt-border group-hover:border-gold group-hover:shadow-glow cursor-pointer group-hover:-translate-y-2 group-hover:scale-105'
                        : 'border-felt-border/50 opacity-50'}`}
                style={{
                    transform: `translateY(${-stackOffset * 2}px)`,
                    zIndex: stackOffset + 1,
                }}
            >
                {/* Card pattern */}
                <div className="absolute inset-2 border border-gold/20 rounded-lg opacity-50" />

                <div className="text-gold text-2xl mb-1 drop-shadow-md">♠</div>
                <div className="text-white text-lg font-bold">{cardsRemaining}</div>
                <div className="text-felt-text text-xs">cards</div>
            </div>

            {/* Tap hint */}
            {canDraw && (
                <div
                    className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-felt-text/70 text-sm
                     opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap
                     font-medium"
                >
                    Tap to draw
                </div>
            )}
        </button>
    );
}
