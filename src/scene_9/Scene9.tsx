import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Background } from '../components/Infographic/Background';
import { KineticText } from '../scene_2/components/KineticText';

// --- Local Components (Image-Forward) ---

const TargetMarker: React.FC<{ x: number, y: number, label?: string, color?: string, delay?: number }> = ({ x, y, label, color = "border-red-600", delay = 0 }) => {
    const frame = useCurrentFrame();

    // Animate in
    const scale = interpolate(frame - delay, [0, 15], [3, 1], { extrapolateRight: "clamp", easing: Easing.elastic(1) });
    const opacity = interpolate(frame - delay, [0, 5], [0, 1], { extrapolateRight: "clamp" });

    return (
        <div
            className="absolute flex flex-col items-center pointer-events-none"
            style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: `translate(-50%, -50%) scale(${scale})`,
                opacity
            }}
        >
            {/* Target Circle */}
            <div className={`w-24 h-24 rounded-full border-4 ${color} shadow-2xl animate-pulse flex items-center justify-center bg-white/10 backdrop-blur-sm`}>
                <div className={`w-3 h-3 ${color.replace('border-', 'bg-')} rounded-full`} />
            </div>

            {/* Label Line & Box */}
            {label && (
                <div className="absolute top-full mt-4 flex flex-col items-center">
                    <div className={`w-1 h-12 ${color.replace('border-', 'bg-')}`} />
                    <div className={`px-8 py-4 bg-white border-2 ${color} shadow-2xl rounded-xl whitespace-nowrap transform transition-transform`}>
                        <span className={`text-3xl font-black ${color.replace('border-', 'text-').replace('-600', '-900')} tracking-tight`}>
                            {label}
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
};

const CameraMove: React.FC<{ children: React.ReactNode; fromScale?: number; toScale?: number; fromX?: number; toX?: number; fromY?: number; toY?: number; rotate?: number }> = ({ children, fromScale = 1, toScale = 1, fromX = 0, toX = 0, fromY = 0, toY = 0, rotate = 0 }) => {
    const frame = useCurrentFrame();
    const { durationInFrames } = useVideoConfig();

    const scale = interpolate(frame, [0, durationInFrames], [fromScale, toScale], { extrapolateRight: "clamp", easing: Easing.bezier(0.25, 0.1, 0.25, 1) });
    const x = interpolate(frame, [0, durationInFrames], [fromX, toX], { extrapolateRight: "clamp", easing: Easing.bezier(0.25, 0.1, 0.25, 1) });
    const y = interpolate(frame, [0, durationInFrames], [fromY, toY], { extrapolateRight: "clamp", easing: Easing.bezier(0.25, 0.1, 0.25, 1) });
    const rotation = interpolate(frame, [0, durationInFrames], [-rotate, rotate], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ transform: `scale(${scale}) translate(${x}px, ${y}px) rotate(${rotation}deg)` }}>
            {children}
        </AbsoluteFill>
    );
};


const ThreeDCard: React.FC<{
    src: string;
    label: string;
    angle: number;
    xOffset: number;
    zOffset: number;
    delay: number;
}> = ({ src, label, angle, xOffset, zOffset, delay }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opacity = interpolate(frame - delay, [0, 10], [0, 1], { extrapolateRight: "clamp" });

    // Smooth entry float
    const enterY = interpolate(frame - delay, [0, 20], [50, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

    // Continuous subtle 3D hover
    const hoverY = interpolate(frame, [0, 100], [0, -10], { extrapolateRight: "clamp", easing: Easing.sin });
    const hoverRot = interpolate(frame, [0, 150], [0, 2], { extrapolateRight: "clamp", easing: Easing.sin });

    return (
        <div
            className="absolute top-1/2 left-1/2 w-[500px] h-[700px]"
            style={{
                transform: `
                    translate3d(calc(-50% + ${xOffset}px), calc(-50% + ${enterY + hoverY}px), ${zOffset}px) 
                    rotateY(${angle + hoverRot}deg)
                `,
                opacity,
                transformStyle: 'preserve-3d',
            }}
        >
            {/* Card Container with Depth */}
            <div className="relative w-full h-full bg-white rounded-2xl shadow-2xl overflow-hidden transform-style-3d border-4 border-white/20">
                <Img src={src} className="w-full h-full object-cover" />

                {/* Gloss/Reflection Effect */}
                <div
                    className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 z-20"
                    style={{
                        transform: `translateX(${interpolate(frame, [0, 60], [-100, 200])}%) skewX(-20deg)`
                    }}
                />

                {/* Dark Gradient Overlay for text readability */}
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent z-10" />

                {/* Label */}
                <div className="absolute bottom-10 left-8 right-8 z-30 transform translate-z-10">
                    <div className="text-white/80 font-bold uppercase tracking-widest text-sm mb-2">Analysis View</div>
                    <h3 className="text-3xl font-black text-white leading-tight drop-shadow-lg">{label}</h3>
                </div>
            </div>

            {/* Shadow on the "floor" */}
            <div
                className="absolute -bottom-16 left-1/2 w-3/4 h-8 bg-black/40 blur-xl rounded-[100%]"
                style={{
                    transform: 'translateX(-50%) rotateX(90deg)',
                    opacity: interpolate(enterY + hoverY, [-10, 50], [0.4, 0.2])
                }}
            />
        </div>
    );
};

const ThreeDComparisonScene: React.FC<{ leftImage: string, rightImage: string, labelLeft: string, labelRight: string }> = ({ leftImage, rightImage, labelLeft, labelRight }) => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();

    // Camera movement
    const cameraZ = interpolate(frame, [0, 100], [200, 0], { easing: Easing.out(Easing.quad) });
    const cameraY = interpolate(frame, [0, 100], [-50, 0], { easing: Easing.out(Easing.quad) });

    return (
        <div style={{
            perspective: '2000px',
            width,
            height,
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            background: 'linear-gradient(to bottom, #f0f4f8 0%, #d9e2ec 100%)' // Subtle environment
        }}>
            <AbsoluteFill style={{
                transform: `translateZ(${cameraZ}px) translateY(${cameraY}px)`,
                transformStyle: 'preserve-3d',
            }}>

                {/* Background Grid acting as floor */}
                <div
                    className="absolute top-1/2 left-1/2 w-[4000px] h-[4000px] opacity-20 pointer-events-none"
                    style={{
                        background: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)',
                        backgroundSize: '50px 50px',
                        transform: 'translate(-50%, -50%) rotateX(90deg) translateZ(-500px)',
                    }}
                />

                {/* Left Card */}
                <ThreeDCard
                    src={leftImage}
                    label={labelLeft}
                    angle={15}
                    xOffset={-300}
                    zOffset={-100}
                    delay={0}
                />

                {/* Right Card */}
                <ThreeDCard
                    src={rightImage}
                    label={labelRight}
                    angle={-15}
                    xOffset={300}
                    zOffset={0}
                    delay={10}
                />

                {/* Floating "VS" Orb in 3D */}
                <div
                    className="absolute top-1/2 left-1/2 w-32 h-32 flex items-center justify-center z-50"
                    style={{
                        transform: `translate(-50%, -50%) translateZ(100px) scale(${interpolate(frame, [20, 40], [0, 1], { extrapolateRight: 'clamp', easing: Easing.elastic(1) })})`
                    }}
                >
                    <div className="w-full h-full bg-blue-900 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(30,58,138,0.6)] border-4 border-white animate-pulse">
                        <span className="font-black text-white text-3xl italic">VS</span>
                    </div>
                </div>

            </AbsoluteFill>
        </div>
    );
};



export const Scene9: React.FC = () => {
    const audioPath = staticFile('/assets/global/scene_9_assets/script_audio.mp3');

    // Load Visual Assets
    const asset00 = staticFile('/assets/global/scene_9_assets/asset_00.png'); // Intro / Analysis
    const asset01 = staticFile('/assets/global/scene_9_assets/asset_01.png'); // W2 Pattern
    const asset02 = staticFile('/assets/global/scene_9_assets/asset_02.png'); // S/C Critical
    const asset03 = staticFile('/assets/global/scene_9_assets/asset_03.png'); // Red Alert (X/XX)

    const { durationInFrames } = useVideoConfig();

    return (
        <AbsoluteFill className="bg-slate-50 font-sans text-blue-900 overflow-hidden">
            <Sequence from={0} durationInFrames={durationInFrames}>
                <Audio src={audioPath} volume={1} />
            </Sequence>

            {/* Base Background - clean but not empty */}
            <Background showGrid={true} />

            {/* --- SEQ 1: Intro (0-1.869s) [0-56] --- */}
            <Sequence from={0} durationInFrames={56}>
                <CameraMove fromScale={1.2} toScale={1.0} fromY={-50} toY={0}>
                    <Img src={asset00} className="w-full h-full object-cover shadow-2xl" />
                </CameraMove>
                <AbsoluteFill className="justify-center items-center">
                    <div className="bg-white/95 px-16 py-12 rounded-2xl shadow-2xl border border-slate-200 backdrop-blur-md">
                        <KineticText text="PRO-LEVEL" type="scale" className="text-9xl font-black tracking-tighter" color="#1e3a8a" />
                        <KineticText text="THINKING" type="slide" delay={10} className="text-7xl font-bold tracking-widest uppercase mt-4 text-center" color="#1e3a8a" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 2: Pattern Logic (1.869-14.745s) [56-442] --- */}
            <Sequence from={56} durationInFrames={386}>
                {/* W2 Analysis - Side by Side Comparison using Real Images */}
                <ThreeDComparisonScene
                    leftImage={asset01} // Assuming Asset 01 contains a W2 example
                    rightImage={asset01} // Reusing for demo, ideally different crops or assets
                    labelLeft="W2 MOJA (DOOR)"
                    labelRight="W2 NYINGI (PANELS)"
                />

                {/* Overlay Text explaining the difference */}
                <AbsoluteFill className="justify-start items-center pt-32 pointer-events-none">
                    <div className="bg-white/95 text-blue-900 px-12 py-6 rounded-full shadow-2xl border-4 border-blue-900 transform hover:scale-105 transition-transform duration-500 animate-bounce">
                        <KineticText text="PATTERN NI MUHIMU" className="text-5xl font-black tracking-tighter" color="#1e3a8a" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 3: Value Change (14.745-19.992s) [442-600] --- */}
            <Sequence from={442} durationInFrames={158}>
                <CameraMove fromScale={1.0} toScale={1.1} fromY={0} toY={-20}>
                    <Img src={asset00} className="w-full h-full object-cover opacity-60 blur-sm" />
                </CameraMove>
                <AbsoluteFill className="justify-center items-center">
                    <div className="bg-yellow-50 border-l-[16px] border-yellow-500 p-16 max-w-5xl shadow-2xl rounded-r-2xl transform rotate-1">
                        <div className="text-8xl font-black text-yellow-700 mb-8 tracking-tight">INABADILISHA VALUE</div>
                        <div className="text-5xl text-blue-900 font-bold leading-relaxed">
                            "Sio lazima iwe mbaya.<br />Lakini inabadilisha <span className="text-black font-black border-b-8 border-yellow-400">Expectations</span>."
                        </div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 4: Critical Areas (S/C) (19.992-31.266s) [600-938] --- */}
            <Sequence from={600} durationInFrames={338}>
                {/* Zoom into Underbody Area of the Sheet */}
                <CameraMove fromScale={1.5} toScale={2.1} fromX={100} toX={-100} fromY={200} toY={200} rotate={1}>
                    <Img src={asset02} className="w-full h-full object-cover shadow-2xl" />
                </CameraMove>

                {/* Target Markers interacting with image - Dark Blue Text */}
                <AbsoluteFill>
                    <TargetMarker x={30} y={60} label="RUST (S)" color="border-orange-500" delay={10} />
                    <TargetMarker x={70} y={80} label="CORROSION (C)" color="border-red-600" delay={60} />
                </AbsoluteFill>

                <AbsoluteFill className="justify-start items-center pt-16">
                    <div className="bg-red-600 text-white px-12 py-5 rounded-xl shadow-2xl font-black text-5xl animate-bounce">
                        ZINGATIA SANA
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 5: Normal Wear (31.266-36.211s) [938-1086] --- */}
            <Sequence from={938} durationInFrames={148}>
                <CameraMove fromScale={1.0} toScale={1.05}>
                    <Img src={asset00} className="w-full h-full object-cover opacity-90" />
                </CameraMove>
                <AbsoluteFill className="justify-center items-center">
                    <div className="grid grid-cols-2 gap-10">
                        {['A1', 'U1', 'A2', 'U2'].map((code, i) => (
                            <div key={i} className="bg-white/95 px-10 py-8 rounded-2xl shadow-xl border-2 border-slate-200 flex flex-col items-center transform hover:scale-110 transition-transform duration-300">
                                <span className="text-7xl font-black text-blue-900">{code}</span>
                                <span className="text-2xl font-black text-blue-800 mt-3 uppercase tracking-wider">Kawaida Tu</span>
                            </div>
                        ))}
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 6: Red Alert (X/XX) (36.211-42.225s) [1086-1267] --- */}
            <Sequence from={1086} durationInFrames={181}>
                <CameraMove fromScale={1.1} toScale={1.3}>
                    <Img src={asset03} className="w-full h-full object-cover" />
                </CameraMove>

                <AbsoluteFill className="justify-center items-center">
                    {/* Big Warning Overlay that feels grounded */}
                    <div className="bg-white p-3 rounded-2xl shadow-2xl rotate-2">
                        <div className="border-8 border-red-600 rounded-xl p-16 flex flex-col items-center bg-red-50">
                            <div className="flex gap-12 mb-8">
                                <span className="text-[10rem] font-black text-red-600 drop-shadow-md">X</span>
                                <span className="text-[10rem] font-black text-red-600 opacity-50 drop-shadow-md">XX</span>
                            </div>
                            <div className="text-6xl font-black text-blue-900 uppercase tracking-tighter">PUNGUZA SPEED</div>
                            <div className="w-full h-3 bg-red-200 my-8" />
                            <div className="text-4xl font-black text-white bg-red-600 px-12 py-4 rounded-full shadow-lg animate-pulse">
                                CHUNGUZA VIZURI
                            </div>
                        </div>
                    </div>
                </AbsoluteFill>
            </Sequence>

        </AbsoluteFill>
    );
};
