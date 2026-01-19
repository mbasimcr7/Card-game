'use client';

interface DeckProps {
    cardsRemaining: number;
    totalCards: number;
    onDraw: () => void;
    disabled: boolean;
}

export default function Deck({ cardsRemaining, totalCards, onDraw, disabled }: DeckProps) {
    // Calculate visual stack height based on remaining cards
    const stackOffset = Math.min(cardsRemaining, 8); // Max 8 visible layers

    return (
        <button
            onClick={onDraw}
            disabled={disabled || cardsRemaining === 0}
            className="relative group focus:outline-none disabled:cursor-not-allowed"
            aria-label={`Draw card. ${cardsRemaining} cards remaining`}
        >
            {/* Stacked cards effect */}
            {Array.from({ length: stackOffset }).map((_, i) => (
                <div
                    key={i}
                    className="absolute rounded-xl bg-gradient-to-br from-felt-dark to-[#0a3129] 
                     border border-felt-border/50 w-20 h-28 md:w-24 md:h-32"
                    style={{
                        transform: `translateY(${-i * 2}px) translateX(${i * 0.5}px)`,
                        zIndex: i,
                        opacity: 1 - (i * 0.08),
                    }}
                />
            ))}

            {/* Top card (interactive) */}
            <div
                className={`relative rounded-xl bg-gradient-to-br from-felt-dark to-[#0a3129] 
                   border-2 border-felt-border w-20 h-28 md:w-24 md:h-32
                   flex flex-col items-center justify-center
                   transition-all duration-200
                   ${!disabled && cardsRemaining > 0
                        ? 'group-hover:border-gold group-hover:shadow-glow cursor-pointer group-hover:-translate-y-1'
                        : 'opacity-50'}`}
                style={{
                    transform: `translateY(${-stackOffset * 2}px)`,
                    zIndex: stackOffset + 1,
                }}
            >
                <div className="text-gold text-2xl mb-1">♠</div>
                <div className="text-white text-sm font-medium">{cardsRemaining}</div>
                <div className="text-felt-text text-xs">cards</div>
            </div>

            {/* Tap hint */}
            {!disabled && cardsRemaining > 0 && (
                <div
                    className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-felt-text/60 text-xs
                     opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                    style={{ transform: `translateX(-50%) translateY(${-stackOffset * 2}px)` }}
                >
                    Tap to draw
                </div>
            )}
        </button>
    );
}
