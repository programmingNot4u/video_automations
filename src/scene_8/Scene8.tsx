import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Background } from '../components/Infographic/Background';
import { KineticText } from '../scene_2/components/KineticText';
import { GlitchContainer, Particles } from '../scene_6/components/Effects';

// --- HUD Components ---

const HudBox = ({ children, title, className = "" }) => (
    <div className={`relative border border-blue-500/30 bg-slate-900/80 backdrop-blur-sm p-6 rounded-lg ${className}`}>
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-blue-400 -mt-1 -ml-1"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-blue-400 -mt-1 -mr-1"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-blue-400 -mb-1 -ml-1"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-blue-400 -mb-1 -mr-1"></div>
        {title && (
            <div className="absolute -top-3 left-6 bg-slate-900 px-2 text-blue-400 text-xs font-mono tracking-widest uppercase">
                {title}
            </div>
        )}
        {children}
    </div>
);

const SeverityBar = ({ level, max = 3, color = "bg-blue-500" }) => {
    return (
        <div className="flex gap-1 mt-2">
            {[...Array(max)].map((_, i) => (
                <div
                    key={i}
                    className={`h-2 flex-1 rounded-sm transition-all duration-300 ${i < level ? color : 'bg-slate-700'}`}
                />
            ))}
        </div>
    );
};

const DamageCode = ({ code, meaning, severity = 0, color = "text-blue-400" }) => {
    return (
        <div className="flex flex-col items-center p-4">
            <div className={`text-9xl font-black ${color} tracking-tighter`}>{code}</div>
            <div className="text-white text-2xl font-bold mt-2 uppercase tracking-wide">{meaning}</div>
            {severity > 0 && <SeverityBar level={severity} color={color.replace('text-', 'bg-')} />}
        </div>
    );
};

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

export const Scene8: React.FC = () => {
    const audioPath = staticFile('/assets/global/scene_8_assets/script_audio.mp3');

    // Load Visual Assets
    const asset00 = staticFile('/assets/global/scene_8_assets/asset_00.png'); // Intro / Map
    const asset01 = staticFile('/assets/global/scene_8_assets/asset_01.png'); // A (Scratch)
    const asset02 = staticFile('/assets/global/scene_8_assets/asset_02.png'); // U (Dent)
    const asset03 = staticFile('/assets/global/scene_8_assets/asset_03.png'); // B (Dent+Scratch)
    const asset04 = staticFile('/assets/global/scene_8_assets/asset_04.png'); // W (Wave)
    const asset05 = staticFile('/assets/global/scene_8_assets/asset_05.png'); // S (Rust)
    const asset06 = staticFile('/assets/global/scene_8_assets/asset_06.png'); // C (Corrosion)
    const asset07 = staticFile('/assets/global/scene_8_assets/asset_07.png'); // X/XX (Replace)
    const asset08 = staticFile('/assets/global/scene_8_assets/asset_08.png'); // Y (Crack)
    const asset09 = staticFile('/assets/global/scene_8_assets/asset_09.png'); // Extras

    const { durationInFrames } = useVideoConfig();

    return (
        <AbsoluteFill className="bg-slate-950 font-sans text-white">
            <Sequence from={0} durationInFrames={durationInFrames}>
                <Audio src={audioPath} volume={1} />
            </Sequence>
            <Background showGrid={true} />
            <Particles count={60} />

            {/* Grid Overlay for Tech Feel */}
            <AbsoluteFill style={{ backgroundSize: '50px 50px', backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)' }} className="pointer-events-none" />

            {/* --- SEQ 1: Intro (0-8.73s) [0-262] --- */}
            <Sequence from={0} durationInFrames={262}>
                <CameraMove fromScale={1.1} toScale={1.2}>
                    <Img src={asset00} className="w-full h-full object-cover opacity-30 mix-blend-screen" />
                </CameraMove>
                <AbsoluteFill className="justify-center items-center">
                    <KineticText text="DAMAGE MAP" type="scale" duration={30} color="#60a5fa" className="text-8xl font-black tracking-tighter" />
                    <div className="mt-8 text-blue-200 text-3xl font-mono animate-pulse">Scanning Vehicle Hull...</div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 2: Concept (8.73-27.28s) [262-818] --- */}
            <Sequence from={262} durationInFrames={556}>
                <AbsoluteFill className="flex flex-row gap-12 justify-center items-center px-20">
                    <HudBox title="IDENTIFIER" className="w-1/3 h-64 flex flex-col justify-center items-center transform hover:scale-105 transition-transform duration-500">
                        <div className="text-8xl font-bold text-white">A</div>
                        <div className="text-gray-400 mt-4 text-center">TYPE<br />(Aina)</div>
                    </HudBox>
                    <div className="text-6xl text-blue-500 font-bold">+</div>
                    <HudBox title="SEVERITY" className="w-1/3 h-64 flex flex-col justify-center items-center transform hover:scale-105 transition-transform duration-500">
                        <div className="text-8xl font-bold text-white">1</div>
                        <div className="text-gray-400 mt-4 text-center">LEVEL<br />(Ukubwa)</div>
                    </HudBox>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 3: A (Scratch) (27.28-33.83s) [818-1015] --- */}
            <Sequence from={818} durationInFrames={197}>
                <CameraMove fromScale={1.0} toScale={1.1} fromX={-50}>
                    <Img src={asset01} className="w-full h-full object-cover opacity-20 filter grayscale" />
                </CameraMove>
                <AbsoluteFill className="flex flex-row justify-center items-center gap-16 z-10">
                    <Sequence from={0} durationInFrames={197}>
                        <DamageCode code="A1" meaning="Small Scratch" severity={1} color="text-yellow-400" />
                    </Sequence>
                    <Sequence from={45} durationInFrames={152}>
                        <DamageCode code="A2" meaning="Medium Scratch" severity={2} color="text-orange-400" />
                    </Sequence>
                    <Sequence from={90} durationInFrames={107}>
                        <DamageCode code="A3" meaning="Large Scratch" severity={3} color="text-red-500" />
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 4: U (Dent) (33.83-39.54s) [1015-1186] --- */}
            <Sequence from={1015} durationInFrames={171}>
                <CameraMove fromScale={1.1} toScale={1.0}>
                    <Img src={asset02} className="w-full h-full object-cover opacity-20 filter sepia" />
                </CameraMove>
                <AbsoluteFill className="flex flex-row justify-center items-center gap-16 z-10">
                    <DamageCode code="U1" meaning="Small Dent" severity={1} color="text-yellow-400" />
                    <Sequence from={45}>
                        <DamageCode code="U2" meaning="Medium Dent" severity={2} color="text-orange-400" />
                    </Sequence>
                    <Sequence from={90}>
                        <DamageCode code="U3" meaning="Big Dent" severity={3} color="text-red-500" />
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 5: B (Dent + Scratch) (39.54-47.45s) [1186-1424] --- */}
            <Sequence from={1186} durationInFrames={238}>
                <CameraMove fromScale={1.0} toScale={1.1} fromY={50}>
                    <Img src={asset03} className="w-full h-full object-cover opacity-20" />
                </CameraMove>
                <AbsoluteFill className="justify-center items-center z-10">
                    <HudBox title="COMPLEX DAMAGE" className="bg-slate-800/90 border-orange-500/50">
                        <div className="flex gap-8 items-center">
                            <div className="text-9xl font-black text-orange-500">B</div>
                            <div className="text-left">
                                <div className="text-4xl font-bold text-white">DENT + SCRATCH</div>
                                <div className="text-2xl text-orange-200 mt-2">Likely Panel Work / Repaint</div>
                            </div>
                        </div>
                    </HudBox>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 6: W (Wave/Repair) (47.45-61.58s) [1424-1847] --- */}
            <Sequence from={1424} durationInFrames={423}>
                <CameraMove rotate={2} fromScale={1.2} toScale={1.0}>
                    <Img src={asset04} className="w-full h-full object-cover opacity-20 filter hue-rotate-90" />
                </CameraMove>
                <GlitchContainer intensity={2}>
                    <AbsoluteFill className="flex flex-col justify-center items-center z-10">
                        <KineticText text="CODE: W" type="scale" color="#f472b6" className="text-9xl font-black mb-8" />
                        <div className="text-4xl text-pink-200 font-bold mb-12">WAVE / REPAIR MARKS</div>
                        <div className="flex gap-12">
                            <div className="flex flex-col items-center">
                                <div className="text-6xl font-bold text-pink-400">W1</div>
                                <div className="text-xl text-white mt-2">Barely Visible</div>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="text-6xl font-bold text-pink-500">W2</div>
                                <div className="text-xl text-white mt-2">Visible</div>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="text-6xl font-bold text-pink-600">W3</div>
                                <div className="text-xl text-white mt-2">Obvious Repair</div>
                            </div>
                        </div>
                    </AbsoluteFill>
                </GlitchContainer>
            </Sequence>

            {/* --- SEQ 7: S & C (Rust/Corrosion) (61.58-70.83s) [1847-2125] --- */}
            <Sequence from={1847} durationInFrames={278}>
                <AbsoluteFill className="flex flex-row">
                    <div className="w-1/2 bg-orange-900/20 flex flex-col justify-center items-center border-r border-white/10 relative overflow-hidden">
                        <Img src={asset05} className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay" />
                        <div className="text-9xl text-orange-500 font-black mb-4 z-10">S</div>
                        <div className="text-4xl text-white font-bold z-10">RUST (Kutu)</div>
                        <div className="text-xl text-orange-300 mt-2 z-10">Surface Level</div>
                    </div>
                    <div className="w-1/2 bg-red-900/20 flex flex-col justify-center items-center relative overflow-hidden">
                        <Img src={asset06} className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay contrast-125" />
                        <div className="text-9xl text-red-600 font-black mb-4 z-10">C</div>
                        <div className="text-4xl text-white font-bold z-10">CORROSION</div>
                        <div className="text-xl text-red-300 mt-2 z-10">Rot / Uozo (Serious!)</div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 8: X & XX (Replacement) (70.83-80.95s) [2125-2428] --- */}
            <Sequence from={2125} durationInFrames={303}>
                <CameraMove fromScale={1.05} toScale={1.0}>
                    <Img src={asset07} className="w-full h-full object-cover opacity-20 grayscale" />
                </CameraMove>
                <AbsoluteFill className="flex flex-col justify-center items-center gap-12 z-10">
                    <Sequence from={0}>
                        <HudBox title="REPLACEMENT NEEDED" className="w-[800px] flex items-center gap-8 border-red-500/50">
                            <div className="text-8xl font-black text-red-500">X</div>
                            <div className="text-3xl text-white">PART NEEDS REPLACEMENT</div>
                        </HudBox>
                    </Sequence>
                    <Sequence from={90}>
                        <HudBox title="ALREADY REPLACED" className="w-[800px] flex items-center gap-8 border-green-500/50">
                            <div className="text-8xl font-black text-green-500">XX</div>
                            <div className="text-3xl text-white">ALREADY REPLACED</div>
                        </HudBox>
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 9: Y (Crack) (80.95-87.64s) [2428-2629] --- */}
            <Sequence from={2428} durationInFrames={201}>
                <CameraMove fromScale={1.1} toScale={1.2}>
                    <Img src={asset08} className="w-full h-full object-cover opacity-20 sepia" />
                </CameraMove>
                <AbsoluteFill className="justify-center items-center z-10">
                    <KineticText text="CODE: Y" type="scale" color="#facc15" className="text-9xl font-black" />
                    <div className="text-5xl text-white font-bold mt-8">CRACK / TEAR</div>
                    <div className="text-2xl text-yellow-200 mt-4">(Bumpers, Skirts, Plastics)</div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 10: Extra Codes (87.64-117.53s) [2629-3526] --- */}
            <Sequence from={2629} durationInFrames={897}>
                <CameraMove fromScale={1.0} toScale={1.05}>
                    <Img src={asset09} className="w-full h-full object-cover opacity-10" />
                </CameraMove>
                <AbsoluteFill className="justify-center items-center z-10">
                    <Sequence from={178} durationInFrames={98}>
                        <AbsoluteFill className="justify-center items-center backdrop-blur-sm bg-slate-900/40">
                            <HudBox title="PAINT" className="flex flex-col items-center w-96 h-96 justify-center scale-110 shadow-2xl bg-slate-900 border-blue-400/50">
                                <div className="text-9xl font-bold text-blue-400">P</div>
                                <div className="mt-4 text-center text-3xl font-bold text-white">Paint / Fade</div>
                            </HudBox>
                        </AbsoluteFill>
                    </Sequence>

                    <Sequence from={276} durationInFrames={101}>
                        <AbsoluteFill className="justify-center items-center backdrop-blur-sm bg-slate-900/40">
                            <HudBox title="GLASS" className="flex flex-col items-center w-96 h-96 justify-center scale-110 shadow-2xl bg-slate-900 border-blue-400/50">
                                <div className="text-9xl font-bold text-blue-400">G</div>
                                <div className="mt-4 text-center text-3xl font-bold text-white">Glass Chip</div>
                            </HudBox>
                        </AbsoluteFill>
                    </Sequence>

                    <Sequence from={377} durationInFrames={108}>
                        <AbsoluteFill className="justify-center items-center backdrop-blur-sm bg-slate-900/40">
                            <HudBox title="COLOR" className="flex flex-col items-center w-96 h-96 justify-center scale-110 shadow-2xl bg-slate-900 border-blue-400/50">
                                <div className="text-9xl font-bold text-blue-400">H</div>
                                <div className="mt-4 text-center text-3xl font-bold text-white">Discoloration</div>
                            </HudBox>
                        </AbsoluteFill>
                    </Sequence>

                    <Sequence from={485} durationInFrames={118}>
                        <AbsoluteFill className="justify-center items-center backdrop-blur-sm bg-slate-900/40">
                            <HudBox title="ALIGNMENT" className="flex flex-col items-center w-96 h-96 justify-center scale-110 shadow-2xl bg-slate-900 border-blue-400/50">
                                <div className="text-9xl font-bold text-blue-400">L</div>
                                <div className="mt-4 text-center text-3xl font-bold text-white">Shifted Panel</div>
                            </HudBox>
                        </AbsoluteFill>
                    </Sequence>

                    <Sequence from={603} durationInFrames={92}>
                        <AbsoluteFill className="justify-center items-center backdrop-blur-sm bg-slate-900/40">
                            <HudBox title="DENT" className="flex flex-col items-center w-96 h-96 justify-center scale-110 shadow-2xl bg-slate-900 border-blue-400/50">
                                <div className="text-9xl font-bold text-blue-400">O</div>
                                <div className="mt-4 text-center text-3xl font-bold text-white">Pushed In</div>
                            </HudBox>
                        </AbsoluteFill>
                    </Sequence>

                    <Sequence from={695} durationInFrames={202}>
                        <AbsoluteFill className="justify-center items-center backdrop-blur-sm bg-slate-900/40">
                            <HudBox title="COMPLEX" className="flex flex-col items-center w-96 h-96 justify-center border-yellow-500 scale-125 shadow-2xl bg-slate-900">
                                <div className="text-9xl font-bold text-yellow-500">BP</div>
                                <div className="mt-4 text-center text-3xl font-bold text-white">Dent + Paint</div>
                                <div className="mt-2 text-center text-yellow-200">See Inspector Comments</div>
                            </HudBox>
                        </AbsoluteFill>
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 11: Quiz (117.53-129.38s) [3526-3882] --- */}
            <Sequence from={3526} durationInFrames={356}>
                <AbsoluteFill className="justify-center items-center bg-blue-900">
                    <KineticText text="QUICK QUIZ" type="scale" color="white" className="text-6xl font-black mb-12" />
                    <Sequence from={30}>
                        <div className="bg-white text-black p-8 rounded-xl shadow-2xl text-center max-w-4xl">
                            <div className="text-4xl font-bold mb-4">"X" on Headlight?</div>
                            <Sequence from={110}>
                                <div className="text-6xl font-black text-red-600 mt-8 animate-bounce">
                                    REPLACEMENT NEEDED!
                                </div>
                            </Sequence>
                        </div>
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

        </AbsoluteFill>
    );
};
