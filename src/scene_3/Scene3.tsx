
import React from 'react';
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Background } from '../components/Infographic';
import { KineticText } from '../scene_2/components/KineticText'; // Reusing from Scene 2
import { THEME } from '../theme';

export const Scene3: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Assets
    const audioPath = staticFile('/assets/global/scene_3_assets/script_audio.mp3');
    const asset00 = staticFile('/assets/global/scene_3_assets/asset_00.png'); // Grades
    const asset01 = staticFile('/assets/global/scene_3_assets/asset_01.png'); // Codes
    const asset02 = staticFile('/assets/global/scene_3_assets/asset_02.png'); // Formula
    const asset03 = staticFile('/assets/global/scene_3_assets/asset_03.png'); // Checklist

    return (
        <AbsoluteFill className="bg-slate-50 font-sans text-slate-800">
            <Audio src={audioPath} />
            <Background showGrid={true} />

            {/* --- BEAT 1: The Grades (0s - 8.72s) [0 - 262 frames] --- */}
            {/* "Mu ddakiika 10 eziddako, ojja kutegeera: buli grade..." */}
            <Sequence from={0} durationInFrames={262}>
                <AbsoluteFill>
                    <Img
                        src={asset00}
                        className="w-full h-full object-cover opacity-10 mix-blend-multiply grayscale"
                        style={{ transform: `scale(${interpolate(frame, [0, 262], [1.0, 1.1])})` }}
                    />
                </AbsoluteFill>

                <AbsoluteFill className="flex flex-col items-center justify-center">
                    <KineticText
                        text="MU DDAKIKA 10"
                        type="fade"
                        delay={10}
                        stagger={2}
                        className="text-4xl font-bold tracking-widest mb-8 text-slate-700"
                    />
                    <KineticText
                        text="OJJA KUTEGEERA"
                        type="slide"
                        delay={40}
                        stagger={2}
                        color={THEME.colors.primary}
                        className="text-7xl font-black leading-none text-center mb-12"
                    />
                    <KineticText
                        text="BULI GRADE"
                        type="scale"
                        delay={70}
                        stagger={2}
                        className="text-5xl font-bold mb-8 text-slate-600"
                    />

                    {/* Rapid Fire Grades */}
                    <div className="flex gap-8 mt-4">
                        {['S', '6', '5', '4.5', '4', '3.5', 'R', '***'].map((grade, i) => (
                            <div key={grade} style={{ opacity: interpolate(frame - (80 + i * 12), [0, 5], [0, 1]) }}>
                                <span className={`text-5xl font-black ${['R', '***'].includes(grade) ? 'text-red-600' : 'text-slate-900'}`}>
                                    {grade}
                                </span>
                            </div>
                        ))}
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- BEAT 2: The Codes (8.72s - 17.45s) [262 - 524 frames] --- */}
            {/* "codes za damage map... amakulu amatuufu..." */}
            <Sequence from={262} durationInFrames={262}>
                <AbsoluteFill>
                    <Img
                        src={asset01}
                        className="w-full h-full object-cover opacity-20 mix-blend-multiply"
                        style={{ transform: `scale(${interpolate(frame, [262, 524], [1.1, 1.2])})` }}
                    />
                </AbsoluteFill>

                <AbsoluteFill className="flex flex-col items-center justify-center">
                    <KineticText
                        text="CODES ZA DAMAGE"
                        type="fade"
                        delay={10}
                        stagger={2}
                        color={THEME.colors.primary}
                        className="text-4xl font-black tracking-[0.2em] mb-8"
                    />

                    <div className="grid grid-cols-2 gap-12 text-center mb-12">
                        <div className="flex flex-col gap-4">
                            <KineticText text="A1" type="scale" delay={30} color={THEME.colors.text} className="text-8xl font-black" />
                            <span className="text-xl text-slate-700 font-bold">SCRATCH</span>
                        </div>
                        <div className="flex flex-col gap-4">
                            <KineticText text="U2" type="scale" delay={45} color={THEME.colors.text} className="text-8xl font-black" />
                            <span className="text-xl text-slate-700 font-bold">DENT</span>
                        </div>
                        <div className="flex flex-col gap-4 col-span-2 mt-4">
                            <KineticText text="W2 / XX" type="scale" delay={60} color={THEME.colors.danger} className="text-9xl font-black animate-pulse" />
                            <span className="text-2xl text-red-600 font-bold">REPAINT / REPLACED</span>
                        </div>
                    </div>

                    <KineticText
                        text="AMAKULU AMATUUFU"
                        type="slide"
                        delay={90}
                        stagger={2}
                        className="text-5xl font-black text-slate-800 bg-white/50 px-8 py-2 rounded-full backdrop-blur-sm"
                    />
                </AbsoluteFill>
            </Sequence>

            {/* --- BEAT 3: The Formula (17.45s - 22.45s) [524 - 674 frames] --- */}
            {/* "GRADE + MAP + NOTES = ENNTEREEZA ENTUUFU" */}
            <Sequence from={524} durationInFrames={150}>
                <AbsoluteFill className="flex flex-col items-center justify-center bg-sky-100 backdrop-blur-xl">
                    <AbsoluteFill>
                        <Img
                            src={asset02}
                            className="w-full h-full object-cover opacity-10 mix-blend-multiply"
                        />
                    </AbsoluteFill>

                    <div className="relative z-10 flex flex-col items-center">
                        <div className="flex items-center gap-6 mb-16">
                            <KineticText text="GRADE" type="slide" delay={10} className="text-8xl font-black text-slate-900" />
                            <span className="text-8xl font-black text-blue-700">+</span>
                            <KineticText text="MAP" type="slide" delay={25} className="text-8xl font-black text-slate-900" />
                            <span className="text-8xl font-black text-blue-700">+</span>
                            <KineticText text="NOTES" type="slide" delay={40} className="text-8xl font-black text-slate-900" />
                        </div>

                        <div className="flex flex-col items-center gap-8">
                            <KineticText text="=" type="scale" delay={60} className="text-[10rem] font-black text-slate-900 leading-none" />
                            <KineticText
                                text="ENNTEREEZA"
                                type="scale"
                                delay={70}
                                stagger={2}
                                color={THEME.colors.success}
                                className="text-[7rem] font-black leading-none drop-shadow-lg text-emerald-700"
                            />
                            <KineticText
                                text="ENTUUFU"
                                type="scale"
                                delay={80}
                                stagger={2}
                                color={THEME.colors.success}
                                className="text-[7rem] font-black leading-none drop-shadow-lg text-emerald-700"
                            />
                        </div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- BEAT 4: Checklist (22.45s - 27.45s) [674 - 824 frames] --- */}
            {/* "checklist ya seconds 60..." */}
            <Sequence from={674} durationInFrames={150}>
                <AbsoluteFill>
                    <Img
                        src={asset03}
                        className="w-full h-full object-cover opacity-20 mix-blend-multiply"
                        style={{ transform: `scale(${interpolate(frame, [674, 824], [1.0, 1.1])})` }}
                    />
                </AbsoluteFill>

                <AbsoluteFill className="flex flex-col items-center justify-center">
                    <div className="bg-yellow-400 text-slate-900 px-12 py-6 transform -rotate-1 shadow-2xl border-4 border-yellow-500 mb-8">
                        <KineticText text="CHECKLIST YA" type="fade" delay={10} className="text-5xl font-extrabold tracking-tight" />
                        <KineticText text="SECONDS 60" type="scale" delay={20} className="text-8xl font-black tracking-tight leading-none" />
                    </div>
                    <KineticText
                        text="GY'OYINZA OKUKOZESA"
                        type="slide"
                        delay={40}
                        stagger={1}
                        className="text-4xl font-bold text-slate-700"
                    />
                    <KineticText
                        text="BULI MULUNDI"
                        type="slide"
                        delay={50}
                        stagger={1}
                        className="text-4xl font-bold text-slate-800"
                    />
                </AbsoluteFill>
            </Sequence>

            {/* --- BEAT 5: Tugende (27.45s - 28.28s) [824 - 854 frames] --- */}
            {/* "Tugende." */}
            <Sequence from={824} durationInFrames={30}>
                <AbsoluteFill className="bg-blue-200 flex items-center justify-center border-8 border-slate-900">
                    <KineticText
                        text="T U G E N D E ."
                        type="scale"
                        delay={0}
                        stagger={2}
                        color={THEME.colors.primary}
                        className="text-[8rem] font-black tracking-tighter text-blue-900 drop-shadow-none flex-col gap-0 leading-[0.8]"
                    />
                </AbsoluteFill>
            </Sequence>

        </AbsoluteFill>
    );
};
