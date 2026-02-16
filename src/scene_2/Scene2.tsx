
import React from 'react';
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Background } from '../components/Infographic'; // Reusing global background
import { THEME } from '../theme';
import { KineticText } from './components/KineticText';

export const Scene2: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Assets
    const audioPath = staticFile('/assets/global/scene_2_assets/script_audio.mp3');
    const mapImg = staticFile('/assets/global/scene_2_assets/asset_00.png');     // Map (Japan -> Uganda)
    const sheetImg = staticFile('/assets/global/scene_2_assets/asset_01.png');   // Auction Sheet
    const happyImg = staticFile('/assets/global/scene_2_assets/asset_02.png');   // Happy Guy
    const xrayImg = staticFile('/assets/global/scene_2_assets/asset_03.png');    // Hidden Defects
    const warnImg = staticFile('/assets/global/scene_2_assets/asset_04.png');    // Warning

    return (
        <AbsoluteFill className="bg-slate-50 font-sans text-slate-800">
            <Audio src={audioPath} />

            {/* 1. Global Consistent Background (Powder Blue Grid) */}
            <Background showGrid={true} />

            {/* --- BEAT 1: The Truth (0s - 4.5s) [0 - 135 frames] --- */}
            {/* "Kwa sababu ukweli ni rahisi tu: grade peke yake haimaanishi kitu." */}
            <Sequence from={0} durationInFrames={135}>
                {/* Image Layer: Floating Auction Sheet */}
                <AbsoluteFill>
                    <Img
                        src={sheetImg}
                        className="w-full h-full object-cover opacity-20 mix-blend-multiply grayscale"
                        style={{
                            transform: `scale(${interpolate(frame, [0, 135], [1.1, 1.2])})`
                        }}
                    />
                </AbsoluteFill>

                {/* Text Layer */}
                <AbsoluteFill className="flex flex-col items-center justify-center">
                    <KineticText
                        text="KWA SABABU UKWELI:"
                        type="fade"
                        delay={10}
                        stagger={2}
                        color={THEME.colors.text}
                        className="text-3xl font-bold tracking-widest mb-6 bg-white/50 px-6 py-2 rounded-full backdrop-blur-sm shadow-sm"
                    />

                    <div className="flex flex-col items-center">
                        <KineticText
                            text="GRADE PEKE YAKE"
                            type="slide"
                            delay={30}
                            stagger={3}
                            color={THEME.colors.primary}
                            className="text-[7rem] font-black leading-none drop-shadow-lg text-center"
                        />
                        <KineticText
                            text="HAIMAANISHI KITU"
                            type="scale"
                            delay={70}
                            stagger={1}
                            color={THEME.colors.danger}
                            className="text-6xl font-black mt-4 tracking-tight"
                        />
                    </div>
                </AbsoluteFill>
            </Sequence>


            {/* --- BEAT 2: Authority (4.5s - 8.3s) [135 - 249 frames] (Duration: 114) --- */}
            {/* "Carbarn Tanzania sisi tunasoma auction sheets kila siku." */}
            <Sequence from={135} durationInFrames={114}>
                {/* Image Layer: Map */}
                <AbsoluteFill>
                    <Img
                        src={mapImg}
                        className="w-full h-full object-cover opacity-20 mix-blend-multiply"
                        style={{
                            transform: `scale(${interpolate(frame, [135, 249], [1.2, 1.0])})`
                        }}
                    />
                </AbsoluteFill>

                <AbsoluteFill className="flex flex-col items-center justify-center gap-6">
                    <KineticText
                        text="CARBARN TANZANIA"
                        type="fade"
                        delay={10}
                        stagger={3}
                        color={THEME.colors.accent}
                        className="text-5xl font-black tracking-widest border-b-8 border-yellow-400 pb-2"
                    />

                    <div className="text-center">
                        <KineticText
                            text="SISI TUNASOMA"
                            type="slide"
                            delay={30}
                            stagger={2}
                            color={THEME.colors.text}
                            className="text-7xl font-black leading-[0.9]"
                        />
                        <KineticText
                            text="AUCTION SHEETS"
                            type="slide"
                            delay={45}
                            stagger={2}
                            color={THEME.colors.secondary}
                            className="text-7xl font-black leading-[0.9]"
                        />
                        <KineticText
                            text="KILA SIKU"
                            type="fade"
                            delay={60}
                            stagger={2}
                            color={THEME.colors.text}
                            className="text-4xl font-bold mt-4 tracking-widest"
                        />
                    </div>
                </AbsoluteFill>
            </Sequence>


            {/* --- BEAT 3: The Promise (8.3s - 13.3s) [249 - 400 frames] (Duration: 151) --- */}
            {/* "Na leo nitakuonyesha exactly jinsi ya kuzisoma kama pro." */}
            <Sequence from={249} durationInFrames={151}>
                {/* Image Layer: Happy/Pro */}
                <AbsoluteFill>
                    <Img
                        src={happyImg}
                        className="w-full h-full object-cover opacity-20 mix-blend-multiply"
                        style={{
                            transform: `scale(${interpolate(frame, [249, 400], [1.1, 1.3])})`
                        }}
                    />
                </AbsoluteFill>

                <AbsoluteFill className="flex flex-col items-center justify-center">
                    <KineticText
                        text="NA LEO NITAKUONYESHA"
                        type="fade"
                        delay={5}
                        stagger={1}
                        color={THEME.colors.text}
                        className="text-4xl font-bold mb-8"
                    />

                    {/* Pro Emphasis */}
                    <div className="relative">
                        <div className="absolute inset-0 blur-md opacity-30 animate-pulse text-blue-500">
                            <KineticText
                                text="EXACTLY JINSI YA"
                                type="scale"
                                delay={30}
                                stagger={0}
                                className="text-[5rem] font-black tracking-tighter"
                            />
                        </div>
                        <KineticText
                            text="EXACTLY JINSI YA"
                            type="scale"
                            delay={30}
                            stagger={2}
                            color={THEME.colors.primary}
                            className="text-[5rem] font-black tracking-tighter relative z-10"
                        />
                    </div>

                    <div className="mt-8 transform -skew-x-12 bg-blue-600 text-white px-10 py-6 shadow-xl">
                        <KineticText
                            text="KUZISOMA KAMA PRO"
                            type="slide"
                            delay={60}
                            stagger={1}
                            color="white"
                            className="text-5xl font-bold skew-x-12"
                        />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* Flash Overlay at 400 for Scene End */}
            <Sequence from={390}>
                <AbsoluteFill style={{ backgroundColor: 'white', opacity: interpolate(frame, [390, 400], [0, 1]) }} />
            </Sequence>

        </AbsoluteFill>
    );
};
