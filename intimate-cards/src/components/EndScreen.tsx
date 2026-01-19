'use client';

interface EndScreenProps {
    playerNames: [string, string];
    onPlayAgain: () => void;
    onNewPlayers: () => void;
}

export default function EndScreen({ playerNames, onPlayAgain, onNewPlayers }: EndScreenProps) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12 text-center">
            {/* Celebration */}
            <div className="mb-8">
                <div className="text-6xl mb-4">✨</div>
                <h1 className="font-serif text-3xl md:text-4xl text-white mb-3">
                    Game Complete!
                </h1>
                <p className="text-felt-text text-lg">
                    {playerNames[0]} & {playerNames[1]} finished all 24 cards
                </p>
            </div>

            {/* Stats */}
            <div className="bg-felt-dark rounded-xl p-6 mb-8 border border-felt-border">
                <p className="text-felt-text text-sm mb-2">You discovered</p>
                <p className="text-gold text-4xl font-serif mb-2">24</p>
                <p className="text-felt-text text-sm">conversation starters</p>
            </div>

            {/* Actions */}
            <div className="w-full max-w-xs space-y-3">
                <button
                    onClick={onPlayAgain}
                    className="w-full py-4 bg-gold text-felt-dark font-semibold rounded-lg
                     hover:bg-gold-light transition-colors duration-200
                     focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 
                     focus:ring-offset-felt"
                >
                    Play Again
                </button>

                <button
                    onClick={onNewPlayers}
                    className="w-full py-4 bg-transparent text-felt-text font-medium rounded-lg
                     border border-felt-border hover:border-gold hover:text-white
                     transition-colors duration-200
                     focus:outline-none focus:ring-2 focus:ring-felt-border focus:ring-offset-2 
                     focus:ring-offset-felt"
                >
                    New Players
                </button>
            </div>

            {/* Footer */}
            <p className="text-felt-text/50 text-sm mt-12">
                Thanks for playing Intimate Cards
            </p>
        </div>
    );
}
