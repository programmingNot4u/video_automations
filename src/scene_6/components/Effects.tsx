import React from 'react';
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from 'remotion';

// --- Particles ---
export const Particles: React.FC<{ count?: number }> = ({ count = 20 }) => {
    const { durationInFrames } = useVideoConfig();
    const frame = useCurrentFrame();

    const particles = new Array(count).fill(0).map((_, i) => ({
        x: random(i + 10) * 100,
        y: random(i + 20) * 100,
        size: random(i + 30) * 3 + 1,
        speed: random(i + 40) * 2 + 1,
        opacity: random(i + 50) * 0.5 + 0.2,
    }));

    return (
        <AbsoluteFill className="pointer-events-none">
            {particles.map((p, i) => {
                const yPos = (p.y + frame * p.speed * 0.2) % 100;
                return (
                    <div
                        key={i}
                        className="absolute rounded-full bg-white blur-[1px]"
                        style={{
                            left: `${p.x}%`,
                            top: `${yPos}%`,
                            width: p.size,
                            height: p.size,
                            opacity: p.opacity,
                        }}
                    />
                );
            })}
        </AbsoluteFill>
    );
};

// --- Scanner Line ---
export const ScannerOverlay: React.FC = () => {
    const frame = useCurrentFrame();
    const { height } = useVideoConfig();
    const pos = (frame * 15) % (height * 1.5) - height * 0.25;

    return (
        <AbsoluteFill className="pointer-events-none">
            {/* Grid */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-10" />

            {/* Moving Line */}
            <div
                style={{ transform: `translateY(${pos}px)` }}
                className="w-full h-2 bg-blue-400/50 shadow-[0_0_20px_rgba(59,130,246,0.8)]"
            />
            <div
                style={{ transform: `translateY(${pos}px)` }}
                className="w-full h-32 bg-gradient-to-t from-blue-500/10 to-transparent"
            />
        </AbsoluteFill>
    );
};


// --- Glitch Container ---
export const GlitchContainer: React.FC<{ children: React.ReactNode; intensity?: number }> = ({ children, intensity = 5 }) => {
    const frame = useCurrentFrame();

    // Trigger glitch randomly every ~30 frames or so
    const isGlitch = random(frame) > 0.9;

    if (!isGlitch) return <>{children}</>;

    const offsetX = (random(frame + 1) - 0.5) * intensity * 2;
    const offsetY = (random(frame + 2) - 0.5) * intensity * 2;
    const skew = (random(frame + 3) - 0.5) * 10;

    // RGB Split simulation
    return (
        <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, transform: `translate(${offsetX * 2}px, ${offsetY}px)`, opacity: 0.5, color: 'red', mixBlendMode: 'screen' }}>
                {children}
            </div>
            <div style={{ position: 'absolute', top: 0, left: 0, transform: `translate(${-offsetX}px, ${-offsetY}px)`, opacity: 0.5, color: 'blue', mixBlendMode: 'screen' }}>
                {children}
            </div>
            <div style={{ transform: `translate(${offsetX}px, ${offsetY}px) skew(${skew}deg)` }}>
                {children}
            </div>
        </div>
    );
};
