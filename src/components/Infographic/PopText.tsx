
import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const PopText: React.FC<{
    text: string;
    className?: string;
    delay?: number;
    color?: string;
    bg?: string;
}> = ({ text, className = '', delay = 0, color = 'white', bg = 'blue-600' }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const activeFrame = Math.max(0, frame - delay);

    const scale = spring({
        frame: activeFrame,
        fps,
        config: { damping: 10, stiffness: 100 }
    });

    return (
        <div
            className={`absolute px-4 py-2 rounded-lg font-bold shadow-lg text-${color} bg-${bg} ${className}`}
            style={{
                transform: `scale(${scale})`,
            }}
        >
            {text}
        </div>
    );
};
