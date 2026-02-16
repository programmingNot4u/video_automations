
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';

export const Arrow: React.FC<{
    direction?: 'right' | 'left' | 'up' | 'down';
    color?: string;
    className?: string;
    delay?: number;
    size?: number;
}> = ({ direction = 'right', color = THEME.colors.secondary, className = '', delay = 0, size = 100 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const activeFrame = Math.max(0, frame - delay);

    // Spring for smooth drawing
    const spr = spring({
        frame: activeFrame,
        fps,
        config: { damping: 20, stiffness: 100 }
    });

    const rotation = {
        right: 0,
        left: 180,
        up: -90,
        down: 90,
    }[direction];

    return (
        <div
            className={`absolute flex items-center justify-center ${className}`}
            style={{
                transform: `rotate(${rotation}deg)`,
                width: size,
                height: size
            }}
        >
            <svg
                width="100%"
                height="100%"
                viewBox="0 0 100 100"
                fill="none"
                stroke={color}
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                    overflow: 'visible'
                }}
            >
                {/* Path: Simple Straight Arrow */}
                <path
                    d="M 10 50 L 90 50 M 60 20 L 90 50 L 60 80"
                    strokeDasharray="150"
                    strokeDashoffset={interpolate(spr, [0, 1], [150, 0])}
                />
            </svg>
        </div>
    );
};
