import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Background } from '../components/Infographic/Background';
import { KineticText } from '../scene_2/components/KineticText';
import { GlitchContainer, Particles, ScannerOverlay } from './components/Effects';

// Helper for cinematic camera moves
const CameraMove = ({ children, fromScale = 1, toScale = 1.1, fromX = 0, toX = 0, fromY = 0, toY = 0, rotate = 0 }) => {
    const frame = useCurrentFrame();
    const { durationInFrames } = useVideoConfig();

    const scale = interpolate(frame, [0, durationInFrames], [fromScale, toScale], { easing: Easing.bezier(0.33, 1, 0.68, 1) });
    const x = interpolate(frame, [0, durationInFrames], [fromX, toX], { easing: Easing.linear });
    const y = interpolate(frame, [0, durationInFrames], [fromY, toY], { easing: Easing.linear });

    return (
        <AbsoluteFill style={{ transform: `scale(${scale}) translate(${x}px, ${y}px) rotate(${rotate}deg)` }}>
            {children}
        </AbsoluteFill>
    );
};

export const Scene6: React.FC = () => {
    // Assets
    const audioPath = staticFile('/assets/global/scene_6_assets/script_audio.mp3');
    const asset00 = staticFile('/assets/global/scene_6_assets/asset_00.png'); // Intro
    const asset01 = staticFile('/assets/global/scene_6_assets/asset_01.png'); // S
    const asset02 = staticFile('/assets/global/scene_6_assets/asset_02.png'); // 6
    const asset03 = staticFile('/assets/global/scene_6_assets/asset_03.png'); // 5
    const asset04 = staticFile('/assets/global/scene_6_assets/asset_04.png'); // 4.5
    const asset05 = staticFile('/assets/global/scene_6_assets/asset_05.png'); // 4
    const asset06 = staticFile('/assets/global/scene_6_assets/asset_06.png'); // 3.5
    const asset07 = staticFile('/assets/global/scene_6_assets/asset_07.png'); // 3
    const asset08 = staticFile('/assets/global/scene_6_assets/asset_08.png'); // 2 & 1
    const asset09 = staticFile('/assets/global/scene_6_assets/asset_09.png'); // Special

    // Config
    const { durationInFrames } = useVideoConfig();
    const DARK_BLUE = '#172554';

    return (
        <AbsoluteFill className="bg-slate-50 font-sans text-blue-950">
            <Sequence from={0} durationInFrames={durationInFrames}>
                <Audio src={audioPath} volume={1} />
            </Sequence>
            <Background showGrid={true} />
            <Particles count={30} />

            {/* --- SEQ 1: Intro - "Kati katuteme..." (0s - 5.36s) [0 - 161] --- */}
            <Sequence from={0} durationInFrames={161}>
                <CameraMove fromScale={1.1} toScale={1} fromY={-50} toY={0}>
                    <Img src={asset00} className="w-full h-full object-cover opacity-30" />
                </CameraMove>
                <AbsoluteFill className="justify-center items-center">
                    <div className="bg-white/90 p-8 rounded-2xl shadow-2xl border-4 border-blue-900 backdrop-blur-sm z-10">
                        <KineticText text="AUCTION GRADES" type="scale" duration={20} color={DARK_BLUE} className="text-8xl font-black mb-4 tracking-tighter" />
                        <KineticText text="ZITEGEEZA KI?" type="slide" delay={10} color="#3b82f6" className="text-6xl font-bold tracking-widest text-center" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 2: Grade S - "Grade S..." (5.36s - 14.22s) [161 - 427] (Dur: 266) --- */}
            <Sequence from={161} durationInFrames={266}>
                <CameraMove fromScale={1.2} toScale={1.0} fromX={50} toX={0}>
                    <Img src={asset01} className="w-full h-full object-cover" />
                    <AbsoluteFill className="bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                </CameraMove>
                <AbsoluteFill className="justify-center items-start pl-24">
                    <div className="flex items-center gap-8 mb-6 z-10">
                        <div className="bg-blue-600 text-white text-9xl font-black p-8 rounded-lg shadow-lg border-4 border-white animate-pulse">S</div>
                        <div className="flex flex-col">
                            <KineticText text="SHOWROOM" type="slide" delay={0} color="white" className="text-8xl font-black drop-shadow-xl" />
                            <KineticText text="ESTATE MPYA" type="slide" delay={10} color="#93c5fd" className="text-7xl font-bold drop-shadow-xl" />
                        </div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 3: Grade 6 - "Grade 6..." (14.22s - 23.6s) [427 - 708] (Dur: 281) --- */}
            <Sequence from={427} durationInFrames={281}>
                <CameraMove fromScale={1.0} toScale={1.1} fromX={-50} toX={0}>
                    <Img src={asset02} className="w-full h-full object-cover" />
                    <AbsoluteFill className="bg-gradient-to-l from-black/80 via-black/40 to-transparent" />
                </CameraMove>
                <ScannerOverlay />
                <AbsoluteFill className="justify-center items-end pr-24 pb-24">
                    <div className="flex flex-col items-end gap-6 z-10">
                        <div className="flex items-center gap-8">
                            <div className="flex flex-col items-end">
                                <KineticText text="LIKE NEW" type="scale" delay={0} color="white" className="text-8xl font-black" />
                                <KineticText text="MILEAGE WANSI" type="slide" delay={10} color="#4ade80" className="text-6xl font-bold" />
                            </div>
                            <div className="bg-green-600 text-white text-9xl font-black p-8 rounded-full shadow-lg border-4 border-white w-40 h-40 flex items-center justify-center">6</div>
                        </div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 4: Grade 5 - "Grade 5..." (23.6s - 31.4s) [708 - 943] (Dur: 235) --- */}
            <Sequence from={708} durationInFrames={235}>
                <CameraMove fromScale={1.1} toScale={1.2} fromY={0} toY={-50}>
                    <Img src={asset03} className="w-full h-full object-cover" />
                    <AbsoluteFill className="bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                </CameraMove>
                <AbsoluteFill className="justify-end items-center pb-24">
                    <div className="flex flex-col items-center gap-8 z-10">
                        <div className="flex items-center gap-6 mb-4">
                            <div className="bg-yellow-500 text-black text-8xl font-black p-6 rounded-xl shadow-lg border-4 border-white">5</div>
                            <KineticText text="CONDITION NNUNGI" type="scale" delay={0} color="white" className="text-9xl font-black tracking-widest drop-shadow-2xl" />
                        </div>
                        <div className="bg-white/10 p-6 rounded-lg backdrop-blur-md border border-white/20 hover:scale-105 transition-transform duration-500">
                            <div className="text-yellow-400 text-5xl font-bold mb-2">Almost Perfect</div>
                        </div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 5: Grade 4.5 - "Sweet Spot / Trap" (31.4s - 49.3s) [943 - 1480] (Dur: 537) --- */}
            <Sequence from={943} durationInFrames={537}>
                <CameraMove fromScale={1.0} toScale={1.1} fromX={-30} toX={30}>
                    <Img src={asset04} className="w-full h-full object-cover" />
                    <AbsoluteFill className="bg-gradient-to-r from-blue-900/90 to-transparent" />
                </CameraMove>
                <AbsoluteFill className="flex flex-col justify-center items-start pl-24 gap-4">
                    <div className="flex items-center gap-6 z-10">
                        <div className="bg-blue-500 text-white text-8xl font-black p-6 rounded-xl">4.5</div>
                        <KineticText text="SWEET SPOT" type="slide" delay={0} color="#60a5fa" className="text-8xl font-black" />
                    </div>
                    <Sequence from={270}> {/* Update sync for Luganda trap warning part */}
                        <div className="bg-red-600/90 p-8 rounded-xl border-4 border-yellow-400 mt-8 z-20">
                            <GlitchContainer intensity={4}>
                                <KineticText text="⚠️ MUTEGO (TRAP)!" type="scale" delay={0} color="white" className="text-6xl font-bold" />
                            </GlitchContainer>
                            <div className="text-white text-3xl mt-2 font-bold animate-pulse">CHECK DAMAGE MAP!</div>
                        </div>
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 6: Grade 4 - "Above Average" (49.3s - 60.3s) [1480 - 1809] (Dur: 329) --- */}
            <Sequence from={1480} durationInFrames={329}>
                <CameraMove fromScale={1.2} toScale={1.0} fromY={-50} toY={0}>
                    <Img src={asset05} className="w-full h-full object-cover" />
                    <AbsoluteFill className="bg-black/80" />
                </CameraMove>
                <ScannerOverlay />
                <AbsoluteFill className="flex flex-col justify-center items-center">
                    <div className="bg-white/10 p-12 rounded-2xl backdrop-blur-md border border-white/20 text-center z-10">
                        <div className="text-white text-9xl font-black mb-4">4.0</div>
                        <KineticText text="ABOVE AVERAGE" type="scale" delay={0} color="#fbbf24" className="text-7xl font-bold" />
                        <div className="grid grid-cols-2 gap-8 mt-8 text-white text-3xl text-left font-medium">
                            <div className="flex items-center gap-2"><span className="text-yellow-400">●</span> Marks Entono</div>
                            <div className="flex items-center gap-2"><span className="text-yellow-400">●</span> Scratches</div>
                            <div className="flex items-center gap-2"><span className="text-yellow-400">●</span> Touch-ups</div>
                            <div className="flex items-center gap-2"><span className="text-yellow-400">●</span> Avg Wear</div>
                        </div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 7: Grade 3.5 - "Average Used" (60.3s - 77.0s) [1809 - 2310] (Dur: 501) --- */}
            <Sequence from={1809} durationInFrames={501}>
                <CameraMove fromScale={1.0} toScale={1.1} fromX={50} toX={-50}>
                    <Img src={asset06} className="w-full h-full object-cover grayscale-[30%]" />
                    <AbsoluteFill className="bg-gradient-to-t from-gray-900/90 via-transparent to-transparent" />
                </CameraMove>
                <AbsoluteFill className="justify-end items-start pl-24 pb-24">
                    <div className="flex items-end gap-6 z-10">
                        <div className="bg-gray-600 text-white text-8xl font-black p-6 rounded-lg">3.5</div>
                        <div className="div">
                            <KineticText text="AVERAGE USED" type="slide" delay={0} color="white" className="text-7xl font-bold" />
                            <div className="text-yellow-400 text-4xl mt-2 font-bold bg-black/50 px-4 py-1">SOMA NOTES & MAP!</div>
                        </div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 8: Grade 3 - "Rough" (77.0s - 91.5s) [2310 - 2745] (Dur: 435) --- */}
            <Sequence from={2310} durationInFrames={435}>
                <CameraMove fromScale={1.1} toScale={1.2} fromY={0} toY={0}>
                    <Img src={asset07} className="w-full h-full object-cover sepia-[50%]" />
                    <AbsoluteFill className="bg-orange-900/60 mix-blend-multiply" />
                </CameraMove>
                <AbsoluteFill className="justify-center items-center">
                    <GlitchContainer intensity={2}>
                        <div className="bg-black/70 p-8 rounded-xl border-4 border-orange-600 z-10">
                            <div className="text-orange-500 text-9xl font-black text-center mb-4">3.0</div>
                            <KineticText text="CONDITION ETABULA" type="scale" delay={0} color="white" className="text-7xl font-bold" />
                            <div className="text-white text-center mt-4 text-3xl font-mono">VISIBLE DAMAGE</div>
                        </div>
                    </GlitchContainer>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 9: Grade 2 & 1 - "Heavy Issues" (91.5s - 132.0s) [2745 - 3962] (Dur: 1217) --- */}
            <Sequence from={2745} durationInFrames={1217}>
                <CameraMove fromScale={1.0} toScale={1.05} fromX={-20} toX={20}>
                    <Img src={asset08} className="w-full h-full object-cover grayscale contrast-125" />
                    <AbsoluteFill className="bg-red-900/40 mix-blend-overlay" />
                </CameraMove>
                <AbsoluteFill className="flex flex-col justify-center items-center gap-12">
                    <Sequence durationInFrames={461}> {/* Grade 2 part */}
                        <div className="flex flex-col items-center z-10">
                            <GlitchContainer intensity={5}>
                                <div className="bg-red-700 text-white text-9xl font-black p-8 rounded-full border-8 border-white">2.0</div>
                            </GlitchContainer>
                            <KineticText text="ISSUES EZIKAKALI" type="scale" delay={10} color="#ef4444" className="text-8xl font-black bg-black/80 px-4 py-2 mt-4" />
                            <div className="text-white text-5xl mt-4 font-bold bg-black/80 px-8 py-2 border-l-8 border-red-600">PROJECT CAR?</div>
                        </div>
                    </Sequence>
                    <Sequence from={461}> {/* Grade 1 part */}
                        <div className="flex flex-col items-center mt-8 z-10">
                            <div className="bg-purple-700 text-white text-9xl font-black p-8 rounded-lg border-4 border-white">1.0</div>
                            <KineticText text="MODIFIED / SPECIAL" type="slide" delay={0} color="#d8b4fe" className="text-7xl font-bold bg-black/80 px-4 py-2 mt-4" />
                            <div className="text-white text-4xl mt-4 bg-black/80 px-6 py-4 text-center max-w-3xl leading-relaxed border-2 border-purple-500/50">
                                Engine Swaps • Turbo Mods • Reliability Issues
                            </div>
                        </div>
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 10: Special Grades (R, RA, A) - "Investigate" (132.0s - 170.8s) [3962 - 5125] (Dur: 1163) --- */}
            <Sequence from={3962} durationInFrames={1163}>
                <CameraMove fromScale={1.2} toScale={1.0} fromY={50} toY={-50}>
                    <Img src={asset09} className="w-full h-full object-cover" />
                    <AbsoluteFill className="bg-indigo-950/90" />
                </CameraMove>
                <AbsoluteFill className="justify-center items-center">
                    <div className="grid grid-cols-3 gap-8 mb-12 z-10">
                        <div className="text-white text-8xl font-black bg-white/10 p-6 rounded border border-white/20 animate-bounce" style={{ animationDelay: '0s' }}>R</div>
                        <div className="text-white text-8xl font-black bg-white/10 p-6 rounded border border-white/20 animate-bounce" style={{ animationDelay: '0.2s' }}>RA</div>
                        <div className="text-white text-8xl font-black bg-white/10 p-6 rounded border border-white/20 animate-bounce" style={{ animationDelay: '0.4s' }}>***</div>
                    </div>
                    <GlitchContainer intensity={3}>
                        <KineticText text="SESEGULA!" type="scale" delay={0} color="#fcd34d" className="text-9xl font-black tracking-widest drop-shadow-[0_10px_10px_rgba(0,0,0,0.8)]" />
                    </GlitchContainer>
                    <div className="text-white text-4xl mt-8 font-light italic">"Totya, Sese gula."</div>
                    <div className="text-white text-2xl mt-4 bg-black/50 px-6 py-2 rounded-full border border-white/20">Repair History • Accident Repair</div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 11: Conclusion - "Don't buy on grade alone" (170.8s - 173.8s) [5125 - 5215] (Dur: 90) --- */}
            <Sequence from={5125} durationInFrames={90}>
                <AbsoluteFill className="bg-black flex items-center justify-center">
                    <KineticText text="TEGEERA GRADE" type="scale" delay={0} color="white" className="text-7xl font-black text-center" />
                    <div className="text-blue-400 text-4xl mt-8 font-bold animate-pulse">SOMA SHEET BULUNGI</div>
                </AbsoluteFill>
            </Sequence>

        </AbsoluteFill>
    );
};
