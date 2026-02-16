import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Background } from '../components/Infographic/Background';
import { KineticText } from '../scene_2/components/KineticText';
import { Particles } from '../scene_6/components/Effects';

// Reuse CameraMove helper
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

const GradeCard: React.FC<{ grade: string; title: string; subtitle: string; color: string; delay?: number }> = ({ grade, title, subtitle, color, delay = 0 }) => {
    const frame = useCurrentFrame();
    const opacity = interpolate(Math.max(0, frame - delay), [0, 10], [0, 1]);
    const y = interpolate(Math.max(0, frame - delay), [0, 20], [50, 0], { extrapolateRight: 'clamp', easing: Easing.out(Easing.ease) });

    return (
        <div style={{ opacity, transform: `translateY(${y}px)` }} className="flex items-center gap-6 bg-white p-6 rounded-xl border border-blue-100 shadow-xl w-[600px] z-10">
            <div style={{ backgroundColor: color }} className="text-white text-7xl font-black w-24 h-24 flex items-center justify-center rounded-lg shadow-md">
                {grade}
            </div>
            <div className="flex flex-col text-left">
                <div className="text-blue-950 text-4xl font-bold">{title}</div>
                <div className="text-blue-600/80 text-2xl font-medium">{subtitle}</div>
            </div>
        </div>
    );
}

export const Scene7: React.FC = () => {
    const audioPath = staticFile('/assets/global/scene_7_assets/script_audio.mp3');
    const asset00 = staticFile('/assets/global/scene_7_assets/asset_00.png'); // A
    const asset01 = staticFile('/assets/global/scene_7_assets/asset_01.png'); // B
    const asset02 = staticFile('/assets/global/scene_7_assets/asset_02.png'); // C
    const asset03 = staticFile('/assets/global/scene_7_assets/asset_03.png'); // D
    const asset04 = staticFile('/assets/global/scene_7_assets/asset_04.png'); // E
    const asset05 = staticFile('/assets/global/scene_7_assets/asset_05.png'); // Causes

    const { durationInFrames } = useVideoConfig();
    const DARK_BLUE = '#172554'; // text-blue-950

    return (
        <AbsoluteFill className="bg-slate-50 font-sans text-blue-950">
            <Sequence from={0} durationInFrames={durationInFrames}>
                <Audio src={audioPath} volume={1} />
            </Sequence>
            <Background showGrid={true} />
            <Particles count={40} />

            {/* --- SEQ 1: Intro (0-2.76s) [0-83] --- */}
            <Sequence from={0} durationInFrames={83}>
                <AbsoluteFill className="flex justify-center items-center">
                    <KineticText text="INTERIOR & EXTERIOR" type="scale" duration={20} color={DARK_BLUE} className="text-8xl font-black tracking-tighter" />
                    <div className="flex gap-8 mt-8">
                        <div className="text-blue-600 text-9xl drop-shadow-lg">💺</div>
                        <div className="text-green-600 text-9xl drop-shadow-lg">🚗</div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 2: List A-E (2.76-7.63s) [83-229] --- */}
            <Sequence from={83} durationInFrames={146}>
                <AbsoluteFill className="flex flex-col items-center justify-center gap-4">
                    <GradeCard grade="A" title="ESINGA OBULUNGI" subtitle="Best" color="#22c55e" delay={0} />
                    <GradeCard grade="B" title="WEAR NTONO" subtitle="Small Wear" color="#3b82f6" delay={15} />
                    <GradeCard grade="C" title="WEAR YA AVERAGE" subtitle="Normal Wear" color="#eab308" delay={30} />
                    <GradeCard grade="D" title="WEAR NYINGI" subtitle="Much Wear" color="#f97316" delay={45} />
                    <GradeCard grade="E" title="CONDITION MBI" subtitle="Bad / Heavy Work" color="#ef4444" delay={60} />
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 3: A vs E (7.63-11.44s) [229-343] --- */}
            <Sequence from={229} durationInFrames={114}>
                <AbsoluteFill className="flex flex-row">
                    <div className="w-1/2 flex justify-center items-center bg-green-50">
                        <GradeCard grade="A" title="ESINGA OBULUNGI" subtitle="Best" color="#22c55e" />
                    </div>
                    <div className="w-1/2 flex justify-center items-center bg-red-50">
                        <GradeCard grade="E" title="ESINGA OBUBI" subtitle="Worst" color="#ef4444" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 4: Grade A (11.44-13.33s) [343-400] --- */}
            <Sequence from={343} durationInFrames={57}>
                <CameraMove fromScale={1.2} toScale={1.0}>
                    <Img src={asset00} className="w-full h-full object-cover" />
                    <AbsoluteFill className="bg-white/30" />
                </CameraMove>
                <AbsoluteFill className="flex justify-center items-center">
                    <GradeCard grade="A" title="KUMPI MPYA" subtitle="Like New" color="#22c55e" />
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 5: Grade B (13.33-15.48s) [400-464] --- */}
            <Sequence from={400} durationInFrames={64}>
                <CameraMove fromScale={1.0} toScale={1.1} fromX={-50}>
                    <Img src={asset01} className="w-full h-full object-cover" />
                    <AbsoluteFill className="bg-white/30" />
                </CameraMove>
                <AbsoluteFill className="flex justify-center items-center">
                    <GradeCard grade="B" title="WEAR NTONO" subtitle="Small Marks" color="#3b82f6" />
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 6: Grade C (15.48-19.93s) [464-598] --- */}
            <Sequence from={464} durationInFrames={134}>
                <CameraMove fromScale={1.1} toScale={1.2} fromY={50}>
                    <Img src={asset02} className="w-full h-full object-cover" />
                    <AbsoluteFill className="bg-white/30" />
                </CameraMove>
                <AbsoluteFill className="flex justify-center items-center">
                    <GradeCard grade="C" title="WEAR YA AVERAGE" subtitle="Normal Usage" color="#eab308" />
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 7: Grade D (19.93-23.77s) [598-713] --- */}
            <Sequence from={598} durationInFrames={115}>
                <CameraMove fromScale={1.0} toScale={1.1}>
                    <Img src={asset03} className="w-full h-full object-cover sepia-[30%]" />
                    <AbsoluteFill className="bg-white/40 mix-blend-overlay" />
                </CameraMove>
                <AbsoluteFill className="flex justify-center items-center">
                    <GradeCard grade="D" title="WEAR NYINGI" subtitle="Stains / Tears" color="#f97316" />
                    <div className="flex gap-8 mt-8">
                        <div className="bg-red-100 border-2 border-red-500 text-red-700 p-4 rounded-xl text-3xl font-bold animate-pulse shadow-lg">EWUNYA? 🤢</div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 8: Grade E (23.77-27.49s) [713-825] --- */}
            <Sequence from={713} durationInFrames={112}>
                <CameraMove fromScale={1.2} toScale={1.0}>
                    <Img src={asset04} className="w-full h-full object-cover grayscale contrast-125" />
                    <AbsoluteFill className="bg-red-900/10" />
                </CameraMove>
                <AbsoluteFill className="flex justify-center items-center">
                    <GradeCard grade="E" title="CONDITION MBI" subtitle="Work Nzito" color="#ef4444" />
                    <KineticText text="BAD CONDITION" type="scale" color="#dc2626" className="text-7xl font-black mt-8 bg-white/80 px-4 py-1" />
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 9: Trick (27.49-28.50s) [825-855] --- */}
            <Sequence from={825} durationInFrames={30}>
                <AbsoluteFill className="bg-yellow-400 flex justify-center items-center">
                    <KineticText text="TRICK YIINO 💡" type="scale" color="black" className="text-8xl font-black" />
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 10: Comparison 1 - 12 Years (28.50-33.37s) [855-1001] --- */}
            <Sequence from={855} durationInFrames={146}>
                <AbsoluteFill className="flex flex-row">
                    <div className="w-1/2 bg-blue-50 h-full flex flex-col justify-center items-center border-r-4 border-blue-200">
                        <div className="text-8xl mb-4">🗓️</div>
                        <KineticText text="MYAKA 12" type="slide" color={DARK_BLUE} className="text-5xl font-bold" />
                        <div className="mt-8 bg-yellow-400 text-black text-6xl font-black p-6 rounded-xl shadow-lg">Grade C</div>
                        <div className="mt-4 text-green-600 text-4xl font-bold">✅ NORMAL</div>
                    </div>
                    <div className="w-1/2 bg-gray-100 h-full opacity-50"></div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 11: Comparison 2 - 2 Years (33.37-38.01s) [1001-1140] --- */}
            <Sequence from={1001} durationInFrames={139}>
                <AbsoluteFill className="flex flex-row">
                    <div className="w-1/2 bg-blue-50 h-full flex flex-col justify-center items-center border-r-4 border-blue-200 opacity-50">
                        <div className="text-8xl mb-4">🗓️</div>
                        <div className="text-blue-900 text-5xl font-bold">MYAKA 12</div>
                        <div className="mt-8 bg-yellow-400 text-black text-6xl font-black p-6 rounded-xl shadow-lg">Grade C</div>
                        <div className="mt-4 text-green-600 text-4xl font-bold">✅ NORMAL</div>
                    </div>
                    <div className="w-1/2 bg-red-50 h-full flex flex-col justify-center items-center">
                        <div className="text-8xl mb-4">👶</div>
                        <KineticText text="MYAKA 2" type="scale" color={DARK_BLUE} className="text-5xl font-bold" />
                        <div className="mt-8 bg-yellow-400 text-black text-6xl font-black p-6 rounded-xl animate-bounce shadow-lg">Grade C</div>
                        <div className="mt-8 bg-yellow-400 text-black text-6xl font-black p-6 rounded-xl animate-bounce shadow-lg">Grade C</div>
                        <div className="mt-4 text-red-600 text-4xl font-bold border-4 border-red-600 px-6 py-2 rounded-lg bg-white">⚠️ STORY?</div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 12: Causes (38.01-46.70s) [1140-1401] --- */}
            <Sequence from={1140} durationInFrames={261}>
                <CameraMove fromScale={1.1} toScale={1.2}>
                    <Img src={asset05} className="w-full h-full object-cover opacity-60" />
                </CameraMove>
                <AbsoluteFill className="flex justify-center items-center">
                    <div className="grid grid-cols-2 gap-12 z-10">
                        <Sequence from={0}>
                            <div className="bg-white p-8 rounded-xl shadow-xl text-center border border-blue-100 transform hover:scale-105 transition-transform">
                                <div className="text-7xl mb-4">👶</div>
                                <div className="text-3xl font-bold text-blue-900">BAANA / KIDS</div>
                            </div>
                        </Sequence>
                        <Sequence from={45}>
                            <div className="bg-white p-8 rounded-xl shadow-xl text-center border border-blue-100 transform hover:scale-105 transition-transform">
                                <div className="text-7xl mb-4">🚬</div>
                                <div className="text-3xl font-bold text-blue-900">SIGALA / SMOKE</div>
                            </div>
                        </Sequence>
                        <Sequence from={90}>
                            <div className="bg-white p-8 rounded-xl shadow-xl text-center border border-blue-100 transform hover:scale-105 transition-transform">
                                <div className="text-7xl mb-4">🥤</div>
                                <div className="text-3xl font-bold text-blue-900">SPILLS</div>
                            </div>
                        </Sequence>
                        <Sequence from={135}>
                            <div className="bg-white p-8 rounded-xl shadow-xl text-center border border-blue-100 transform hover:scale-105 transition-transform">
                                <div className="text-7xl mb-4">🔨</div>
                                <div className="text-3xl font-bold text-blue-900">HARD USE</div>
                            </div>
                        </Sequence>
                    </div>
                    <Sequence from={180}>
                        <AbsoluteFill className="flex justify-center items-end pb-32">
                            <div className="text-white text-5xl font-black bg-blue-600 px-12 py-6 rounded-full shadow-2xl z-20 animate-bounce whitespace-nowrap leading-tight">
                                CHECK INSPECTOR NOTES!
                            </div>
                        </AbsoluteFill>
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 13: Conclusion (46.70-51.55s) [1401-1547] --- */}
            <Sequence from={1401} durationInFrames={146}>
                <AbsoluteFill className="bg-slate-900 flex flex-col justify-center items-center">
                    <KineticText text="INTERIOR KISINGA GRADE" type="scale" color="#4ade80" className="text-8xl font-black" />
                    <div className="text-white mt-8 text-4xl max-w-3xl text-center font-light leading-relaxed">
                        "Interior letter eyinza okuba important okusinga overall grade."
                    </div>
                </AbsoluteFill>
            </Sequence>

        </AbsoluteFill>
    );
};
