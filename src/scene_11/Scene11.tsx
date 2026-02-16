
import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { JapaneseAuctionSheet } from '../components/JapaneseAuctionSheet';
import { KineticText } from '../scene_2/components/KineticText';

// --- Local Components (Motion Graphics) ---

const ThreeDSheet: React.FC<{ src?: string; children?: React.ReactNode; rotateX?: number; rotateY?: number; scale?: number; delay?: number }> = ({ src, children, rotateX = 0, rotateY = 0, scale = 1, delay = 0 }) => {
    const frame = useCurrentFrame();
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
                {src && <Img src={src} className="w-[500px] h-auto object-cover opacity-90" />}
                {children}
                {/* Highlight overlay */}
                <div
                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent pointer-events-none z-20"
                    style={{
                        transform: `translateX(${interpolate(frame, [0, 60], [-100, 200])}%) skewX(-20deg)`
                    }}
                />
            </div>
        </div>
    );
};

const ThreeDPhoto: React.FC<{ src: string; rotation?: number; delay?: number; className?: string }> = ({ src, rotation = 15, delay = 0, className = "" }) => {
    const frame = useCurrentFrame();
    const activeFrame = frame - delay;

    const scale = interpolate(activeFrame, [0, 15], [0, 1], { extrapolateRight: "clamp", easing: Easing.elastic(1) });
    const floatY = interpolate(frame, [0, 100], [0, -15], { loop: true, easing: Easing.sin });
    const rotate = interpolate(frame, [0, 300], [rotation, rotation + 5]);

    return (
        <div className={`absolute ${className}`} style={{ perspective: '1000px' }}>
            <div
                className="p-3 bg-white shadow-[0_20px_40px_rgba(0,0,0,0.5)] transform transition-transform"
                style={{
                    transform: `scale(${scale}) translateY(${floatY}px) rotateY(${rotate}deg) rotateZ(${rotation / 2}deg)`,
                    transformStyle: 'preserve-3d'
                }}
            >
                <Img src={src} className="w-64 h-64 object-cover border border-gray-200" />
            </div>
        </div>
    )
}

const CinematicBackground: React.FC<{ src?: string; opacity?: number; blur?: number; scaleOffset?: number }> = ({ src, opacity = 0.2, blur = 3, scaleOffset = 0 }) => {
    const frame = useCurrentFrame();

    // Slow pan/zoom with slight 3D rotation
    const scale = interpolate(frame, [0, 1200], [1.1 + scaleOffset, 1.3 + scaleOffset]);
    const x = interpolate(frame, [0, 1200], [0, -50]);
    const y = interpolate(frame, [0, 1200], [0, -30]);
    const rotateX = interpolate(frame, [0, 1200], [0, 5]);
    const rotateY = interpolate(frame, [0, 1200], [0, -5]);

    return (
        <AbsoluteFill className="bg-slate-900 overflow-hidden -z-10 perspective-1000">
            {src && (
                <Img
                    src={src}
                    style={{
                        transform: `scale(${scale}) translate(${x}px, ${y}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
                        opacity: opacity,
                        filter: `blur(${blur}px) grayscale(80%) contrast(1.2)`
                    }}
                    className="absolute inset-0 w-full h-full object-cover"
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/90" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
        </AbsoluteFill>
    );
}

const WarningItem: React.FC<{ text: string; image: string; delay: number; color: string }> = ({ text, image, delay, color }) => {
    const frame = useCurrentFrame();
    const activeFrame = frame - delay;

    // Elastic pop-in
    const scale = interpolate(activeFrame, [0, 15], [0, 1], { extrapolateRight: "clamp", easing: Easing.elastic(1) });
    const opacity = interpolate(activeFrame, [0, 10], [0, 1], { extrapolateRight: "clamp" });

    // Continuous hover effect
    const floatY = interpolate(frame, [0, 60], [0, -10], { loop: true, easing: Easing.sin });

    return (
        <div style={{ opacity, transform: `scale(${scale}) translateY(${floatY}px)` }} className="w-full aspect-[4/5] relative group">
            <div className="absolute inset-0 bg-black/40 rounded-3xl transform rotate-3 blur-sm translate-y-4 translate-x-4 transition-all duration-500 group-hover:rotate-6 group-hover:translate-x-6" />
            <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl bg-slate-900">
                <Img src={image} className="w-full h-full object-cover transform scale-110 group-hover:scale-125 transition-transform duration-[2s]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />

                <div className="absolute bottom-0 left-0 w-full p-6">
                    <div className={`text-4xl font-black uppercase tracking-tighter leading-none mb-2 ${color} drop-shadow-lg`}>
                        {text}
                    </div>
                    <div className="h-1 w-12 bg-white/50 rounded-full" />
                </div>
            </div>
        </div>
    );
}


export const Scene11: React.FC = () => {
    const audioPath = staticFile('/assets/global/scene_11_assets/script_audio.mp3');
    const asset00 = staticFile('/assets/global/scene_11_assets/asset_00.png');
    const asset01 = staticFile('/assets/global/scene_11_assets/asset_01.png'); // Smoke
    const asset02 = staticFile('/assets/global/scene_11_assets/asset_02.png'); // Water
    const asset03 = staticFile('/assets/global/scene_11_assets/asset_03.png'); // Warning Lights
    const asset04 = staticFile('/assets/global/scene_11_assets/asset_04.png'); // Oil
    const asset05 = staticFile('/assets/global/scene_11_assets/asset_05.png'); // Sounds
    const asset06 = staticFile('/assets/global/scene_11_assets/asset_06.png'); // Parts
    const asset07 = staticFile('/assets/global/scene_11_assets/asset_07.png'); // Bonus/Summary
    // asset_00 is likely a document image, good for background

    const { durationInFrames } = useVideoConfig();

    return (
        <AbsoluteFill className="bg-slate-50 font-sans text-slate-900 overflow-hidden">
            <Sequence from={0} durationInFrames={durationInFrames}>
                <Audio src={audioPath} volume={1} />
            </Sequence>

            {/* Global Background (Fallback) */}
            <Sequence from={0} durationInFrames={durationInFrames}>
                <CinematicBackground src={asset00} opacity={0.1} />
            </Sequence>

            {/* --- SEQ 1: Buyers vs Notes (0-5.88s) [0-177] --- */}
            <Sequence from={0} durationInFrames={177}>
                <CinematicBackground src={asset00} opacity={0.4} blur={4} />
                <AbsoluteFill className="justify-center items-center">
                    <ThreeDPhoto src={asset00} className="top-20 left-20" rotation={-15} />
                    <ThreeDPhoto src={asset07} className="bottom-20 right-20" rotation={15} delay={20} />

                    <div className="relative z-10 text-center">
                        <KineticText text="BUYERS ABASINGA" className="text-6xl font-bold text-white mb-4 drop-shadow-xl" color="#ffffff" />
                        <div className="flex items-center justify-center gap-8">
                            <KineticText text="BATUNUULIRA GRADE" className="text-8xl font-black text-slate-300 opacity-50 line-through decoration-red-600 decoration-[12px]" color="#cbd5e1" />
                        </div>
                    </div>
                    <Sequence from={90}>
                        <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-md z-20">
                            <KineticText text="INSPECTOR NOTES" className="text-9xl font-black text-yellow-400 drop-shadow-[0_0_35px_rgba(250,204,21,0.6)]" color="#facc15" />
                            <KineticText text="ZE ZIRI MU MAZIMA" className="absolute top-[65%] text-6xl font-bold text-white tracking-[0.2em]" color="#ffffff" />
                        </div>
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 2: Warnings List (5.88-13.54s) [177-406] --- */}
            <Sequence from={177} durationInFrames={229}>
                {/* Dynamic Background for Sequence 2 */}
                <AbsoluteFill className="overflow-hidden">
                    <Img src={asset01} className="absolute inset-0 w-full h-full object-cover blur-3xl opacity-30 scale-150 animate-pulse" />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/80 to-slate-900" />
                </AbsoluteFill>

                <AbsoluteFill className="justify-center items-center px-16">
                    <div className="grid grid-cols-3 gap-8 w-full max-w-7xl">
                        <WarningItem text="EWUNYA YA SIGALA" image={asset01} delay={0} color="text-gray-200" />
                        <WarningItem text="WATER SIGNS" image={asset02} delay={20} color="text-blue-400" />
                        <WarningItem text="WARNING LIGHTS" image={asset03} delay={40} color="text-red-500" />
                        <WarningItem text="OIL LEAKS" image={asset04} delay={60} color="text-yellow-400" />
                        <WarningItem text="AMALOBOOZI" image={asset05} delay={80} color="text-purple-400" />
                        <WarningItem text="PARTS EZIBULIDDWA" image={asset06} delay={100} color="text-orange-400" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 3: Impact / Decision (13.54-21.19s) [406-636] --- */}
            <Sequence from={406} durationInFrames={230}>
                <CinematicBackground src={asset03} opacity={0.5} blur={6} scaleOffset={0.2} />

                <AbsoluteFill className="justify-center items-center">
                    <ThreeDPhoto src={asset03} className="top-10 right-[20%]" rotation={10} delay={0} />
                    <ThreeDPhoto src={asset06} className="bottom-10 left-[20%]" rotation={-10} delay={30} />

                    <KineticText text="EBINTU EBIKYUSA" className="text-6xl font-bold text-white mb-8 drop-shadow-xl relative z-10" color="#ffffff" />
                    <div className="bg-white p-16 rounded-[3rem] shadow-[0_0_50px_rgba(220,38,38,0.5)] text-center transform -rotate-2 relative z-10 border-4 border-red-100">
                        <span className="text-7xl font-black text-red-600 block mb-2 tracking-tight">DECISION YO</span>
                        <span className="text-9xl font-black text-slate-900 block tracking-tight">AMANGU</span>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 4: Translation Importance (21.19-29.07s) [636-872] --- */}
            <Sequence from={636} durationInFrames={236}>
                <CinematicBackground src={asset07} opacity={0.4} blur={6} />
                <AbsoluteFill className="justify-center items-center">
                    <ThreeDPhoto src={asset00} className="top-[15%] left-[10%]" rotation={-20} delay={0} />

                    <div className="text-center z-10">
                        <KineticText text="GRADING EYINZA OKWAWUKANA" className="text-4xl font-bold text-blue-100 mb-12 bg-blue-900/50 px-8 py-2 rounded-full backdrop-blur-sm" color="#dbeafe" />

                        <div className="flex flex-col items-center gap-6">
                            <span className="text-9xl font-black text-white drop-shadow-2xl">TRANSLATION</span>
                            <span className="text-8xl font-black text-yellow-400 drop-shadow-2xl">YA MUGASO NNYO</span>
                        </div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 5: Quote (29.07-31.28s) [872-938] --- */}
            <Sequence from={872} durationInFrames={66}>
                <CinematicBackground src={asset00} opacity={0.6} blur={2} />
                <AbsoluteFill className="justify-center items-center bg-white/80">
                    <ThreeDPhoto src={asset01} className="right-[-50px] top-[-50px]" rotation={45} />
                    <div className="border-y-[12px] border-black py-10 w-full text-center relative z-10 bg-white/50 backdrop-blur-sm">
                        <KineticText text="TAFSIRIZA NOTES" className="text-8xl font-black text-black tracking-tighter" color="#000000" />
                        <KineticText text="BULI KASEERA" className="text-7xl font-bold text-red-600 mt-4 uppercase" color="#dc2626" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 6: Bonus / Mileage (31.28-40.08s) [938-1202] --- */}
            <Sequence from={938} durationInFrames={264}>
                <CinematicBackground src={asset00} opacity={0.1} />
                <AbsoluteFill className="flex-row bg-slate-100/90">
                    <div className="w-1/2 h-full flex flex-col justify-center p-12 relative z-10">
                        <KineticText text="BONUS (MU BWANGU)" className="text-5xl font-bold text-slate-400 mb-4" color="#94a3b8" />
                        <KineticText text="CHECK MILEAGE" className="text-8xl font-black text-blue-900 leading-none" color="#1e3a8a" />
                        <div className="mt-8 text-2xl font-medium text-slate-600 bg-white/50 p-6 rounded-xl border border-slate-200 backdrop-blur-sm">
                            Symbols like <span className="font-bold text-red-600 border-2 border-red-600 rounded px-2 mx-1">*</span> or <span className="font-bold text-red-600 border-2 border-red-600 rounded px-2 mx-1">$</span> matter.
                        </div>
                    </div>
                    <div className="w-1/2 h-full flex items-center justify-center relative">
                        {/* 3D Auction Sheet Container */}
                        <ThreeDSheet rotateY={-15} rotateX={5} scale={1.1} delay={0}>
                            <div className="w-[550px] bg-white shadow-2xl rounded-lg overflow-hidden border border-gray-200">
                                {/* Using the Actual Component */}
                                <JapaneseAuctionSheet
                                    lotNumber="8291"
                                    carName="TOYOTA HARRIER"
                                    chassisCode="ZSU60-123456"
                                    modelYear="2018"
                                    totalGrade="4"
                                    interiorGrade="B"
                                    mileage="45,000"
                                    colorName="PEARL"
                                    salesPoints={['Sunroof', 'Leather', 'JBL Audio']}
                                    notes="Dashboard sticky. Seat wrinkle. Wheel scratch."
                                    options={{ sunroof: true, leather: true, nav: true, alloyWheel: true }}
                                    highlightSection="map"
                                // Highlighting the map section to show the 'truth'
                                />
                            </div>
                        </ThreeDSheet>
                    </div>
                </AbsoluteFill>
            </Sequence>

        </AbsoluteFill>
    );
};
