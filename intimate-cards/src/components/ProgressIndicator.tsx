interface ProgressIndicatorProps {
    current: number;
    total: number;
}

export default function ProgressIndicator({ current, total }: ProgressIndicatorProps) {
    const displayCurrent = Math.max(0, current);

    return (
        <div className="flex items-center gap-3">
            {/* Text indicator */}
            <span className="text-felt-text text-sm">
                Card <span className="text-white font-medium">{displayCurrent}</span> of {total}
            </span>

            {/* Progress bar */}
            <div className="w-24 h-1.5 bg-felt-dark rounded-full overflow-hidden">
                <div
                    className="h-full bg-gold rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${(displayCurrent / total) * 100}%` }}
                />
            </div>
        </div>
    );
}
