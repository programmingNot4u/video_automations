
import React, { useMemo } from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../../theme';

export const Typography: React.FC<{
    text: string;
    variant?: 'title' | 'label' | 'highlight' | 'body';
    delay?: number;
    color?: string;
    bg?: string;
    className?: string;
}> = ({ text, variant = 'body', delay = 0, color, bg, className = '' }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const activeFrame = Math.max(0, frame - delay);

    // Styles based on variant
    const styles = useMemo(() => {
        switch (variant) {
            case 'title':
                return {
                    fontSize: '6rem',
                    fontWeight: 900,
                    lineHeight: 1.5, // Increased significantly
                    letterSpacing: '-0.02em',
                    color: color || THEME.colors.primary,
                    fontFamily: THEME.fonts.main,
                    padding: '0.25em 0.1em', // Increased padding for safety
                };
            case 'label':
                return {
                    fontSize: '2rem',
                    fontWeight: 700,
                    padding: '0.5rem 1.5rem',
                    borderRadius: '999px',
                    color: color || 'white',
                    backgroundColor: bg || THEME.colors.secondary,
                    fontFamily: THEME.fonts.main,
                };
            case 'highlight':
                return {
                    fontSize: '4rem',
                    fontWeight: 800,
                    color: color || THEME.colors.accent,
                    fontFamily: THEME.fonts.main,
                    textShadow: '0 4px 10px rgba(0,0,0,0.1)',
                    lineHeight: 1.2, // Increased
                    padding: '0.1em 0' // Added padding
                };
            default:
                return {
                    fontSize: '1.5rem',
                    fontWeight: 500,
                    color: color || THEME.colors.text,
                    fontFamily: THEME.fonts.main,
                };
        }
    }, [variant, color, bg]);

    // Animations
    // Title: Masked Slide Up
    if (variant === 'title') {
        const slide = spring({
            frame: activeFrame,
            fps,
            config: { damping: 12, stiffness: 100 }
        });

        return (
            <div style={{ overflow: 'hidden', ...styles }} className={className}>
                <div style={{ transform: `translateY(${interpolate(slide, [0, 1], [100, 0])}%)` }}>
                    {text}
                </div>
            </div>
        );
    }

    // Label: Scale + Follow through
    if (variant === 'label') {
        const scale = spring({
            frame: activeFrame,
            fps,
            config: { damping: 15, stiffness: 120 }
        });

        return (
            <div style={{ transform: `scale(${scale})`, ...styles }} className={`shadow-lg ${className}`}>
                {text}
            </div>
        );
    }

    return (
        <div style={{ opacity: interpolate(activeFrame, [0, 10], [0, 1]), ...styles }} className={className}>
            {text}
        </div>
    );
};
