
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

export const AbstractBackground: React.FC = () => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();

    return (
        <AbsoluteFill style={{ backgroundColor: '#0f172a' }}>
            <svg width={width} height={height}>
                <defs>
                    <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                        <stop offset="0%" style={{ stopColor: '#1e293b', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#0f172a', stopOpacity: 1 }} />
                    </radialGradient>
                    <filter id="noiseFilter">
                        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                        <feColorMatrix type="saturate" values="0" />
                        <feComponentTransfer>
                            <feFuncA type="table" tableValues="0 0.5" />
                        </feComponentTransfer>
                    </filter>
                </defs>

                {/* Background Gradient */}
                <rect width="100%" height="100%" fill="url(#grad1)" />

                {/* Animated Gradient Orbs */}
                <circle cx={width * 0.2} cy={height * 0.3} r="400" fill="#3b82f6" opacity="0.1">
                    <animate attributeName="cy" values={`${height * 0.3};${height * 0.4};${height * 0.3}`} dur="10s" repeatCount="indefinite" />
                </circle>
                <circle cx={width * 0.8} cy={height * 0.7} r="500" fill="#0f172a" opacity="0.1">
                    <animate attributeName="cx" values={`${width * 0.8};${width * 0.7};${width * 0.8}`} dur="15s" repeatCount="indefinite" />
                </circle>

                {/* Noise Overlay */}
                <rect width="100%" height="100%" filter="url(#noiseFilter)" opacity="0.05" />
            </svg>
            {/* Vignette */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'radial-gradient(circle, transparent 40%, #020617 100%)',
                pointerEvents: 'none',
            }} />
        </AbsoluteFill>
    );
};
