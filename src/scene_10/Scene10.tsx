
import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { KineticText } from '../scene_2/components/KineticText';

// --- Local Components (Motion Graphics) ---

const GlitchText: React.FC<{ text: string; className?: string; delay?: number }> = ({ text, className, delay = 0 }) => {
    const frame = useCurrentFrame();
    const activeFrame = frame - delay;

    // Random glitch offsets
    const x = activeFrame > 0 && activeFrame < 10 && activeFrame % 2 === 0 ? random(activeFrame) * 10 - 5 : 0;
    const y = activeFrame > 0 && activeFrame < 10 && activeFrame % 3 === 0 ? random(activeFrame + 1) * 10 - 5 : 0;
    const opacity = interpolate(activeFrame, [0, 5], [0, 1]);
    const scale = interpolate(activeFrame, [0, 5], [2, 1], { extrapolateRight: "clamp", easing: Easing.elastic(1) });

    return (
        <div style={{ transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity }} className={className}>
            {text}
        </div>
    );
};

const ThreeDSheet: React.FC<{ src: string; rotateX?: number; rotateY?: number; scale?: number; delay?: number }> = ({ src, rotateX = 0, rotateY = 0, scale = 1, delay = 0 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const activeFrame = frame - delay;

    // Pop-in Animation
    const entranceScale = interpolate(activeFrame, [0, 20], [0, 1], { extrapolateRight: "clamp", easing: Easing.elastic(1) });
    const entranceOpacity = interpolate(activeFrame, [0, 10], [0, 1], { extrapolateRight: "clamp" });

    // Continuous floating animation
    const floatY = interpolate(frame, [0, 100], [0, -20], { extrapolateRight: "clamp", easing: Easing.sin });
    const floatRot = interpolate(frame, [0, 150], [0, 5], { extrapolateRight: "clamp", easing: Easing.sin });

    return (
        <div style={{ perspective: '1000px', transformStyle: 'preserve-3d', opacity: entranceOpacity }}>
            <div
                className="relative bg-white p-2 shadow-2xl rounded-sm"
                style={{
                    transform: `rotateX(${rotateX}deg) rotateY(${rotateY + floatRot}deg) translateY(${floatY}px) scale(${scale * entranceScale})`,
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }}
            >
                <Img src={src} className="w-[500px] h-auto object-cover opacity-90" />
                {/* Highlight overlay */}
                <div
                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent pointer-events-none z-20"
                    style={{
                        transform: `translateX(${interpolate(frame, [0, 60], [-100, 200])}%) skewX(-20deg)`
                    }}
                />
                {/* Texture Overlay for realism */}
                <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none z-10" />
            </div>
        </div>
    );
};

const CinematicBackground: React.FC<{ src?: string }> = ({ src }) => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();

    // Slow pan/zoom
    const scale = interpolate(frame, [0, 1200], [1.1, 1.3]);
    const x = interpolate(frame, [0, 1200], [0, -50]);
    const y = interpolate(frame, [0, 1200], [0, -20]);

    return (
        <AbsoluteFill className="bg-slate-900 overflow-hidden -z-10">
            {src && (
                <Img
                    src={src}
                    style={{
                        transform: `scale(${scale}) translate(${x}px, ${y}px)`,
                        opacity: 0.15,
                        filter: 'blur(3px) grayscale(100%) contrast(1.2)'
                    }}
                    className="absolute inset-0 w-full h-full object-cover"
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
        </AbsoluteFill>
    );
}


export const Scene10: React.FC = () => {
    const audioPath = staticFile('/assets/global/scene_10_assets/script_audio.mp3');

    // Load Assets
    const asset00 = staticFile('/assets/global/scene_10_assets/asset_00.png');
    const asset01 = staticFile('/assets/global/scene_10_assets/asset_01.png');
    const asset02 = staticFile('/assets/global/scene_10_assets/asset_02.png');
    const asset03 = staticFile('/assets/global/scene_10_assets/asset_03.png');

    const { durationInFrames } = useVideoConfig();

    return (
        <AbsoluteFill className="bg-slate-50 font-sans text-slate-900 overflow-hidden">
            <Sequence from={0} durationInFrames={durationInFrames}>
                <Audio src={audioPath} volume={1} />
            </Sequence>

            {/* Cinematic Background Layer */}
            <CinematicBackground src={asset00} />

            {/* --- SEQ 1: The Scary Grades (0-4.63s) [0-139] --- */}
            <Sequence from={0} durationInFrames={139}>
                <AbsoluteFill className="justify-center items-center">
                    <div className="grid grid-cols-2 gap-12 z-10">
                        <GlitchText text="R" className="text-[12rem] font-black text-red-600 font-mono drop-shadow-[0_0_15px_rgba(220,38,38,0.8)]" delay={10} />
                        <GlitchText text="RA" className="text-[12rem] font-black text-red-600 font-mono opacity-90 drop-shadow-[0_0_15px_rgba(220,38,38,0.6)]" delay={25} />
                        <GlitchText text="A" className="text-[12rem] font-black text-red-500 font-mono opacity-80 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" delay={40} />
                        <GlitchText text="0" className="text-[12rem] font-black text-red-800 font-mono drop-shadow-[0_0_15px_rgba(153,27,27,0.8)]" delay={55} />
                    </div>
                    <div className="absolute bottom-20 z-20">
                        <KineticText text="GRADES EZITYA ABANTU" className="text-6xl font-black text-white tracking-widest drop-shadow-lg" color="#ffffff" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 2: Repair History (4.63-11.84s) [139-355] --- */}
            <Sequence from={139} durationInFrames={216}>
                <AbsoluteFill className="justify-center items-center">
                    <Img src={asset00} className="absolute inset-0 w-full h-full object-cover opacity-20" />
                    <div className="relative z-10 bg-white/90 p-12 rounded-2xl shadow-2xl border-l-8 border-blue-600">
                        <KineticText text="HISTORY YA" className="text-6xl font-black text-slate-400" color="#64748b" />
                        <KineticText text="REPAIR / ACCIDENT" className="text-8xl font-black text-blue-900 mt-2" color="#1e3a8a" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 3: Accident Repair Context (11.84-16.33s) [355-490] --- */}
            <Sequence from={355} durationInFrames={135}>
                <AbsoluteFill className="flex-row">
                    <div className="w-1/2 h-full flex items-center justify-center border-r-2 border-white/10 relative">
                        <div className="absolute inset-0 bg-blue-900/10 backdrop-blur-sm" />
                        <ThreeDSheet src={asset01} rotateY={20} rotateX={10} scale={0.8} delay={10} />
                    </div>
                    <div className="w-1/2 h-full flex flex-col items-center justify-center p-12">
                        <div className="text-5xl font-bold text-slate-500 mb-4">AMAZIMA GALI NTI</div>
                        <div className="text-7xl font-black text-blue-900">SI MBI</div>
                        <div className="text-7xl font-black text-blue-900">AUTOMATIC</div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 4: The Truth (16.33-22.64s) [490-679] --- */}
            <Sequence from={490} durationInFrames={189}>
                <AbsoluteFill className="bg-blue-900 justify-center items-center">
                    <div className="text-center">
                        <KineticText text="KITEGEEZA KINO" className="text-4xl font-bold text-blue-200 mb-8 tracking-widest" color="#bfdbfe" />
                        <div className="flex items-center gap-8">
                            <span className="text-9xl font-black text-white">R / RA</span>
                            <span className="text-9xl font-black text-red-400 line-through decoration-8 decoration-white">MBI</span>
                        </div>
                        <KineticText text="TEKITWALA NTI MBI" className="text-5xl font-bold text-white mt-12 bg-white/10 px-8 py-4 rounded-full" color="#ffffff" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 5: Inspector Notes (22.64-24.26s) [679-728] --- */}
            {/* Short segment regarding "Practical Rule", moved slightly to fit flow */}
            <Sequence from={679} durationInFrames={49}>
                <AbsoluteFill className="justify-center items-center bg-slate-100">
                    <KineticText text="PRACTICAL RULE Y'ENO" className="text-6xl font-black text-blue-900" color="#1e3a8a" />
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 6: The Rule Explanation (24.26-30.99s) [728-930] --- */}
            <Sequence from={728} durationInFrames={202}>
                <AbsoluteFill className="justify-center items-center bg-slate-900">
                    <div className="flex items-center gap-8 text-white font-mono text-8xl">
                        <span className="text-yellow-400">R/RA</span>
                        <span>+</span>
                        <span className="text-red-500">X/XX</span>
                        <span>=</span>
                        <span className="bg-red-600 px-8 py-2 rounded-lg animate-pulse">🚩</span>
                    </div>

                    <div className="mt-16 bg-white/10 px-12 py-6 rounded-2xl border border-white/20">
                        <KineticText text="VERIFY NNYO" className="text-6xl font-black text-white" color="#ffffff" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 7: Conclusion (30.99-37.71s) [930-1131] --- */}
            <Sequence from={930} durationInFrames={201}>
                <AbsoluteFill className="justify-center items-center bg-green-50">
                    <Img src={asset03} className="absolute w-full h-full object-cover opacity-10" />

                    <div className="relative z-10 flex flex-col items-center">
                        <div className="w-48 h-48 bg-green-500 rounded-full flex items-center justify-center shadow-2xl mb-8 animate-bounce">
                            <span className="text-9xl text-white">✓</span>
                        </div>
                        <KineticText text="SMART" className="text-6xl font-bold text-green-800" color="#166534" />
                        <KineticText text="BUY" className="text-9xl font-black text-green-600" color="#16a34a" />
                    </div>
                </AbsoluteFill>
            </Sequence>

        </AbsoluteFill>
    );
};
