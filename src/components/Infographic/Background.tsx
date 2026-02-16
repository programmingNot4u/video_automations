
import React from 'react';
import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const Background: React.FC<{
    className?: string;
    showGrid?: boolean;
    imageSrc?: string; // Optional background image
}> = ({ className = '', showGrid = true, imageSrc }) => {
    const frame = useCurrentFrame();
    const { durationInFrames } = useVideoConfig();

    // Slow movement for background image (Ken Burns)
    const scale = interpolate(frame, [0, durationInFrames], [1.1, 1.25]);
    const translate = interpolate(frame, [0, durationInFrames], [0, -20]);

    return (
        <AbsoluteFill
            className={`bg-slate-50 ${className}`}
            style={{
                backgroundColor: '#f0f9ff', // Powder blueish white base
                overflow: 'hidden'
            }}
        >
            {/* 1. Low Opacity Animated Background Image */}
            {imageSrc && (
                <AbsoluteFill>
                    <Img
                        src={imageSrc}
                        className="w-full h-full object-cover opacity-10 grayscale mix-blend-multiply"
                        style={{
                            transform: `scale(${scale}) translateY(${translate}px)`
                        }}
                    />
                </AbsoluteFill>
            )}

            {/* 2. Grid Pattern Overlay */}
            {showGrid && (
                <AbsoluteFill
                    style={{
                        backgroundImage: `
                            linear-gradient(to right, rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
                        `,
                        backgroundSize: '40px 40px',
                        maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)' // Fade grid at edges
                    }}
                />
            )}

            {/* 3. Vignette for depth */}
            <AbsoluteFill
                style={{
                    background: 'radial-gradient(circle at center, transparent 0%, rgba(30, 58, 138, 0.05) 100%)'
                }}
            />
        </AbsoluteFill>
    );
};
