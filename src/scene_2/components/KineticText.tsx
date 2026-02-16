
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface KineticTextProps {
    text: string;
    style?: React.CSSProperties;
    className?: string; // Tailwind classes
    delay?: number;
    stagger?: number; // Delay between characters
    type?: 'fade' | 'slide' | 'scale' | 'typewriter';
    color?: string;
}

export const KineticText: React.FC<KineticTextProps> = ({
    text,
    style,
    className = '',
    delay = 0,
    stagger = 2,
    type = 'slide',
    color = 'white',
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const words = text.split(' ');
    // We can split by words or characters. For Cinematic look, characters usually look better for short titles.
    // Let's split by characters but keep word grouping structure for spacing.

    return (
        <div className={`flex flex-wrap justify-center gap-[0.3em] ${className}`} style={{ ...style, color }}>
            {words.map((word, wIndex) => {
                // Calculate cumulative index for stagger across words
                const previousChars = words.slice(0, wIndex).join('').length;

                return (
                    <div key={wIndex} className="flex">
                        {word.split('').map((char, cIndex) => {
                            const globalCharIndex = previousChars + cIndex;
                            const charDelay = delay + (globalCharIndex * stagger);
                            const activeFrame = Math.max(0, frame - charDelay);

                            let transform = '';
                            let opacity = 1;

                            const spr = spring({
                                frame: activeFrame,
                                fps,
                                config: { damping: 12, stiffness: 100 }
                            });

                            if (type === 'slide') {
                                const y = interpolate(spr, [0, 1], [100, 0]);
                                transform = `translateY(${y}%)`;
                                opacity = interpolate(activeFrame, [0, 5], [0, 1]);
                            } else if (type === 'scale') {
                                const s = interpolate(spr, [0, 1], [0, 1]);
                                transform = `scale(${s})`;
                                opacity = interpolate(activeFrame, [0, 5], [0, 1]);
                            } else if (type === 'fade') {
                                opacity = interpolate(activeFrame, [0, 15], [0, 1]);
                            }

                            return (
                                <span
                                    key={cIndex}
                                    style={{
                                        display: 'inline-block',
                                        transform,
                                        opacity,
                                    }}
                                >
                                    {char}
                                </span>
                            );
                        })}
                    </div>
                );
            })}
        </div>
    );
};
