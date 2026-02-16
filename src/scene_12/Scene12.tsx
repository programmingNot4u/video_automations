import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Background } from '../components/Infographic/Background';
import { KineticText } from '../scene_2/components/KineticText';
import { Particles } from '../scene_6/components/Effects';

// Reuse CameraMove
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

const CheckCard: React.FC<{ number: string; title: string; subtitle: string; color: string; delay?: number }> = ({ number, title, subtitle, color, delay = 0 }) => {
    const frame = useCurrentFrame();
    const opacity = interpolate(Math.max(0, frame - delay), [0, 10], [0, 1]);
    const x = interpolate(Math.max(0, frame - delay), [0, 20], [-100, 0], { extrapolateRight: 'clamp', easing: Easing.out(Easing.ease) });

    return (
        <div style={{ opacity, transform: `translateX(${x}px)` }} className="flex items-center gap-6 bg-white p-8 rounded-2xl border border-slate-100 shadow-2xl w-[800px] z-10 mb-4 mx-auto">
            <div style={{ backgroundColor: color }} className="text-white text-7xl font-black w-24 h-24 flex items-center justify-center rounded-xl shadow-md shrink-0">
                {number}
            </div>
            <div className="flex flex-col text-left">
                <div className="text-slate-900 text-5xl font-bold uppercase tracking-tight leading-none mb-1">{title}</div>
                <div className="text-slate-500 text-2xl font-medium">{subtitle}</div>
            </div>
        </div>
    );
}

export const Scene12: React.FC = () => {
    const audioPath = staticFile('/assets/global/scene_12_assets/script_audio.mp3');
    const asset00 = staticFile('/assets/global/scene_12_assets/asset_00.png'); // Overall
    const asset01 = staticFile('/assets/global/scene_12_assets/asset_01.png'); // Interior/Ext
    const asset02 = staticFile('/assets/global/scene_12_assets/asset_02.png'); // Damage Map
    const asset03 = staticFile('/assets/global/scene_12_assets/asset_03.png'); // Inspector Notes
    const asset04 = staticFile('/assets/global/scene_12_assets/asset_04.png'); // Photos

    const { durationInFrames } = useVideoConfig(); // ~826 frames (27.5s)
    const DARK_BLUE = '#1e3a8a';

    return (
        <AbsoluteFill className="bg-slate-50 font-sans text-blue-950">
            <Sequence from={0} durationInFrames={durationInFrames}>
                <Audio src={audioPath} volume={1} />
            </Sequence>
            <Background showGrid={true} />
            <Particles count={50} />

            {/* --- SEQ 1: Intro / Overall (0-3.26s) [0-98] --- */}
            <Sequence from={0} durationInFrames={98}>
                <CameraMove fromScale={1.2} toScale={1}>
                    <Img src={asset00} className="w-full h-full object-cover opacity-10" />
                </CameraMove>
                <AbsoluteFill className="flex justify-center items-center">
                    <KineticText text="SYSTEM ENO QUICK" type="scale" duration={15} color={DARK_BLUE} className="text-8xl font-black tracking-tighter" />
                    <Sequence from={40}>
                        <CheckCard number="1" title="OVERALL GRADE" subtitle="Eri mu Zone ki?" color="#3b82f6" />
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 2: Letters (3.26-6.92s) [98-208] --- */}
            <Sequence from={98} durationInFrames={110}>
                <CameraMove fromScale={1} toScale={1.1} fromX={-20}>
                    <Img src={asset01} className="w-full h-full object-cover opacity-20" />
                </CameraMove>
                <AbsoluteFill className="flex justify-center items-center">
                    <CheckCard number="2" title="INT / EXT LETTERS" subtitle="Zikwatagana n'emyaka?" color="#8b5cf6" />
                    <div className="flex gap-12 mt-8">
                        <Sequence from={10}><div className="text-8xl p-6 bg-white rounded-2xl shadow-xl border-b-8 border-blue-200">A</div></Sequence>
                        <Sequence from={20}><div className="text-8xl p-6 bg-white rounded-2xl shadow-xl border-b-8 border-blue-200">B</div></Sequence>
                        <Sequence from={30}><div className="text-8xl p-6 bg-slate-200 rounded-2xl shadow-xl opacity-50">C</div></Sequence>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 3: Damage Map (6.92-12.50s) [208-375] --- */}
            <Sequence from={208} durationInFrames={167}>
                <CameraMove fromScale={1.1} toScale={1} fromY={20}>
                    <Img src={asset02} className="w-full h-full object-cover opacity-30 invert" />
                </CameraMove>
                <AbsoluteFill className="flex justify-center items-center">
                    <CheckCard number="3" title="DAMAGE MAP" subtitle="Noonya W, XX, S/C" color="#ef4444" />
                    <div className="flex gap-4 mt-8">
                        <Sequence from={10}><span className="text-6xl font-black text-red-600 border-4 border-red-600 rounded-lg p-6 bg-white shadow-lg">W</span></Sequence>
                        <Sequence from={30}><span className="text-6xl font-black text-red-600 border-4 border-red-600 rounded-lg p-6 bg-white shadow-lg">XX</span></Sequence>
                        <Sequence from={50}><span className="text-6xl font-black text-red-600 border-4 border-red-600 rounded-lg p-6 bg-white shadow-lg">S/C</span></Sequence>
                    </div>
                    <Sequence from={80}>
                        <div className="mt-8 text-2xl font-bold bg-white/80 px-4 py-2 rounded">PANELS MMEKA?</div>
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 4: Inspector Notes (12.50-15.06s) [375-452] --- */}
            <Sequence from={375} durationInFrames={77}>
                <AbsoluteFill className="flex justify-center items-center bg-yellow-50">
                    <CheckCard number="4" title="INSPECTOR NOTES" subtitle="Noonya Deal Breakers" color="#f59e0b" />
                    <KineticText text="DEAL BREAKERS" type="scale" color="#b45309" className="text-7xl font-black mt-8" />
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 5: Photos (15.06-18.20s) [452-546] --- */}
            <Sequence from={452} durationInFrames={94}>
                <CameraMove fromScale={1} toScale={1.1}>
                    <Img src={asset04} className="w-full h-full object-cover opacity-25" />
                </CameraMove>
                <AbsoluteFill className="flex justify-center items-center">
                    <CheckCard number="5" title="PHOTOS" subtitle="Map ekwatagana?" color="#10b981" />
                    <div className="flex items-center gap-8 mt-8">
                        <div className="bg-white p-4 rounded shadow-lg transform -rotate-3"><Img src={asset02} className="w-48 h-32 object-contain" /></div>
                        <div className="text-6xl font-bold text-slate-400">vs</div>
                        <div className="bg-white p-4 rounded shadow-lg transform rotate-3"><Img src={asset04} className="w-48 h-32 object-cover" /></div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 6: Safety (18.20-22.31s) [546-669] --- */}
            <Sequence from={546} durationInFrames={123}>
                <AbsoluteFill className="bg-green-50 flex justify-center items-center">
                    <KineticText text="BINO 5" type="scale" color="#15803d" className="text-9xl font-black mb-8" />
                    <div className="flex gap-4">
                        {[0, 5, 10, 15, 20].map((d, i) => {
                            const active = useCurrentFrame() - d;
                            const scale = interpolate(active, [0, 10], [0, 1], { extrapolateRight: "clamp", easing: Easing.elastic(1) });
                            return (
                                <div key={i} style={{ transform: `scale(${scale})` }} className="text-6xl text-green-600 bg-white rounded-full p-4 shadow-xl border-4 border-green-200">
                                    ✅
                                </div>
                            );
                        })}
                    </div>
                    <Sequence from={40}>
                        <div className="mt-8 bg-green-600 text-white text-7xl font-black px-12 py-4 rounded-full shadow-2xl animate-bounce">
                            SAFE!
                        </div>
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 7: Trap (22.31-27.54s) [669-826] --- */}
            <Sequence from={669} durationInFrames={157}>
                <AbsoluteFill className="bg-slate-900 flex justify-center items-center">
                    <KineticText text="BWE BITAKWATAGANA..." type="scale" color="#fca5a5" className="text-5xl font-bold mb-8" />
                    <div className="border-8 border-red-600 p-12 rounded-3xl bg-red-900/50 backdrop-blur-sm">
                        <KineticText text="MUTEGO! ⚠️" type="scale" color="#ef4444" className="text-9xl font-black" />
                    </div>
                    <div className="mt-8 text-white text-3xl opacity-80">(THE TRAP)</div>
                </AbsoluteFill>
            </Sequence>

        </AbsoluteFill>
    );
};
