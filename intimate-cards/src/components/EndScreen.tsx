'use client';

interface EndScreenProps {
    playerNames: [string, string];
    onPlayAgain: () => void;
    onNewPlayers: () => void;
}

export default function EndScreen({ playerNames, onPlayAgain, onNewPlayers }: EndScreenProps) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12 text-center screen-enter">
            {/* Celebration */}
            <div className="mb-10">
                <div className="text-6xl mb-6 animate-fade-in">✨</div>
                <h1 className="font-serif text-4xl md:text-5xl text-white mb-4">
                    Game Complete!
                </h1>
                <p className="text-felt-text text-lg">
                    <span className="text-gold">{playerNames[0]}</span>
                    {' & '}
                    <span className="text-gold">{playerNames[1]}</span>
                </p>
            </div>

            {/* Stats Card */}
            <div className="bg-felt-dark/80 rounded-2xl p-8 mb-10 border border-felt-border
                      shadow-lg backdrop-blur-sm">
                <p className="text-felt-text text-sm mb-3 uppercase tracking-widest">You explored</p>
                <p className="text-gold text-6xl font-serif mb-2 drop-shadow-lg">24</p>
                <p className="text-white text-lg">meaningful questions</p>
            </div>

            {/* Actions */}
            <div className="w-full max-w-xs space-y-4">
                <button
                    onClick={onPlayAgain}
                    className="w-full py-4 bg-gold text-felt-dark font-bold rounded-xl
                     text-lg btn-primary
                     focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 
                     focus:ring-offset-felt"
                >
                    🔄 Play Again
                </button>

                <button
                    onClick={onNewPlayers}
                    className="w-full py-4 bg-transparent text-felt-text font-semibold rounded-xl
                     border-2 border-felt-border hover:border-gold hover:text-white
                     btn-secondary
                     focus:outline-none focus:ring-2 focus:ring-felt-border focus:ring-offset-2 
                     focus:ring-offset-felt"
                >
                    New Players
                </button>
            </div>

            {/* Footer */}
            <p className="text-felt-text/40 text-sm mt-14 tracking-wide">
                Thanks for connecting 💚
            </p>
        </div>
    );
}
