
import React from 'react';
import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export const SplitLayout: React.FC<{
    imageSrc?: string;
    imageContent?: React.ReactNode; // Optional custom content for image side (e.g. 3D component)
    children: React.ReactNode; // Text/Content side
    reverse?: boolean;
    className?: string;
}> = ({ imageSrc, imageContent, children, reverse = false, className = '' }) => {
    const frame = useCurrentFrame();
    const { durationInFrames } = useVideoConfig();

    // 3D Zoom Effect (Ken Burns) - Slow scale up
    const zoom = interpolate(frame, [0, durationInFrames], [1, 1.15], {
        extrapolateRight: 'clamp',
    });

    return (
        <AbsoluteFill
            className={`flex ${reverse ? 'flex-row-reverse' : 'flex-row'} items-center justify-between px-16 ${className}`}
        >
            {/* --- IMAGE SIDE (50%) --- */}
            <div className="w-1/2 h-full flex items-center justify-center relative overflow-hidden rounded-2xl my-16 shadow-2xl bg-white/50 border border-white/60 backdrop-blur-sm">
                <div className="absolute inset-0 overflow-hidden rounded-2xl">
                    {imageSrc ? (
                        <Img
                            src={imageSrc}
                            className="w-full h-full object-cover"
                            style={{
                                transform: `scale(${zoom})`,
                            }}
                        />
                    ) : (
                        imageContent
                    )}
                </div>

                {/* 3D Glass Reflection Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none" />
            </div>

            {/* --- CONTENT SIDE (45%) --- */}
            <div className="w-[45%] h-full flex flex-col justify-center relative z-10 pl-8">
                {children}
            </div>
        </AbsoluteFill>
    );
};
