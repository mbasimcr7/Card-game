interface TurnIndicatorProps {
    currentPlayerName: string;
    isCardRevealed: boolean;
}

export default function TurnIndicator({ currentPlayerName, isCardRevealed }: TurnIndicatorProps) {
    return (
        <div className="text-center animate-fade-in">
            <p className="text-felt-text text-sm uppercase tracking-widest mb-1 font-medium">
                {isCardRevealed ? 'Card revealed' : 'Current turn'}
            </p>
            <p className="text-2xl font-medium">
                <span className={!isCardRevealed ? 'player-glow' : 'text-white'}>
                    {currentPlayerName}
                </span>
                {!isCardRevealed && (
                    <span className="text-felt-text ml-2 text-lg">draws</span>
                )}
            </p>
        </div>
    );
}
