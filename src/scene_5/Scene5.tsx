
import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Background } from '../components/Infographic';
import { JapaneseAuctionSheet } from '../components/JapaneseAuctionSheet';
import { KineticText } from '../scene_2/components/KineticText';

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

// Highlight Overlay Helper
const HighlightBox = ({ x, y, width, height, delay = 0, color = "border-blue-500" }) => {
    const frame = useCurrentFrame();
    const opacity = interpolate(frame, [delay, delay + 10], [0, 1]);
    const scale = interpolate(frame, [delay, delay + 10], [1.2, 1], { easing: Easing.elastic(1) });

    return (
        <div
            className={`absolute border-4 ${color} rounded-lg z-20 shadow-[0_0_20px_rgba(59,130,246,0.5)]`}
            style={{
                left: x,
                top: y,
                width: width,
                height: height,
                opacity,
                transform: `scale(${scale})`
            }}
        />
    );
};

export const Scene5: React.FC = () => {
    // Assets
    const audioPath = staticFile('/assets/global/scene_5_assets/script_audio.mp3');

    // We will use the JapaneseAuctionSheet component primarily
    // But we might load some generated assets for the "Photos" part if they look good
    // asset_00 to 07 are available. Let's assume asset_05/06/07 are car photos/details.
    const photo1 = staticFile('/assets/global/scene_5_assets/asset_05.png');
    const photo2 = staticFile('/assets/global/scene_5_assets/asset_06.png');

    // Config
    const { durationInFrames } = useVideoConfig();
    const DARK_BLUE = '#172554';
    const BLUE_900 = '#1e3a8a';

    // Mock Data for this scene
    const sheetData = {
        lotNumber: "8892",
        auctionDate: "2023-11-05",
        history: "Private",
        engineCC: "2400",
        carName: "ALPHARD",
        chassisCode: "AGH30-802911",
        modelYear: "2020",
        doors: "5D",
        gradeVariant: "S C-PKG",
        totalGrade: "4.0",
        interiorGrade: "B",
        registrationYear: "2020",
        registrationMonth: "02",
        mileage: "62,000",
        colorName: "BLACK",
        colorCode: "202",
        fuel: "Petrol",
        transmission: "FAT",
        ac: "AAC",
        inspectionMonth: "02",
        inspectionDay: "25",
        options: { sunroof: true, leather: true, nav: true, powerSteering: true, powerWindows: true, airbag: true, alloyWheel: true, tv: true },
        salesPoints: ["Dual Sunroof", "JBL Premium", "360 Camera", "Modellista Kit"],
        notes: "Seat wrinkles.\nConsole scratch.\nWheel scratch.",
        marks: [{ x: 30, y: 20, label: "A1" }, { x: 70, y: 85, label: "B1" }]
    };

    return (
        <AbsoluteFill className="bg-slate-50 font-sans text-blue-950">
            <Sequence from={0} durationInFrames={durationInFrames}>
                <Audio src={audioPath} volume={1} />
            </Sequence>
            <Background showGrid={true} />

            {/* --- SEQ 1: Intro - "Ukifungua auction sheet..." (0s - 3.4s) [0 - 102] --- */}
            <Sequence from={0} durationInFrames={102}>
                <CameraMove fromScale={1} toScale={1.5} fromX={0} toX={0} fromY={0} toY={0}>
                    <div className="w-full h-full flex items-center justify-center">
                        <JapaneseAuctionSheet {...sheetData} />
                    </div>
                </CameraMove>
                <AbsoluteFill className="justify-center items-center">
                    <KineticText text="SCAN ORDER" type="scale" duration={20} color="#172554" className="text-8xl font-black drop-shadow-xl bg-white/80 px-4 rounded-xl text-blue-900" />
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 2: Grade - "Overall grade, mara nyingi..." (3.4s - 6.7s) [102 - 201] (Dur: 99) --- */}
            <Sequence from={102} durationInFrames={99}>
                <CameraMove fromScale={2.5} toScale={2.7} fromX={-300} toX={-300} fromY={300} toY={300}>
                    <div className="w-full h-full flex items-center justify-center">
                        <div className="relative">
                            <JapaneseAuctionSheet {...sheetData} highlightSection="grade" />
                        </div>
                    </div>
                </CameraMove>
                <AbsoluteFill className="flex justify-start items-center pl-20 pt-20">
                    <div className="bg-white/90 p-6 rounded-lg shadow-xl border-l-8 border-blue-900">
                        <KineticText text="1. OVERALL GRADE" type="slide" delay={5} color={DARK_BLUE} className="text-5xl font-black" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 3: Int/Ext - "Herufi za interior..." (6.7s - 9.4s) [201 - 282] (Dur: 81) --- */}
            <Sequence from={201} durationInFrames={81}>
                <CameraMove fromScale={3.0} toScale={3.0} fromX={-300} toX={-300} fromY={200} toY={200}>
                    <div className="w-full h-full flex items-center justify-center">
                        <div className="relative">
                            <JapaneseAuctionSheet {...sheetData} highlightSection="interior" />
                        </div>
                    </div>
                </CameraMove>
                <AbsoluteFill className="flex justify-start items-center pl-20">
                    <div className="bg-white/90 p-6 rounded-lg shadow-xl border-l-8 border-blue-800">
                        <KineticText text="2. INT / EXT" type="slide" delay={0} color={BLUE_900} className="text-5xl font-black" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 4: Map - "Damage map..." (9.4s - 12.7s) [282 - 381] (Dur: 99) --- */}
            <Sequence from={282} durationInFrames={99}>
                <CameraMove fromScale={2.2} toScale={2.0} fromX={-350} toX={-350} fromY={-300} toY={-300}>
                    <div className="w-full h-full flex items-center justify-center">
                        <div className="relative">
                            <JapaneseAuctionSheet {...sheetData} highlightSection="map" />
                        </div>
                    </div>
                </CameraMove>
                <AbsoluteFill className="flex justify-start items-end pl-20 pb-20">
                    <div className="bg-white/90 p-6 rounded-lg shadow-xl border-l-8 border-red-600">
                        <KineticText text="3. DAMAGE MAP" type="scale" delay={10} color={DARK_BLUE} className="text-6xl font-black" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 5: Notes - "Inspector notes..." (12.7s - 16.8s) [381 - 504] (Dur: 123) --- */}
            <Sequence from={381} durationInFrames={123}>
                <CameraMove fromScale={2.5} toScale={2.7} fromX={200} toX={200} fromY={-50} toY={-50}>
                    <div className="w-full h-full flex items-center justify-center">
                        <div className="relative">
                            <JapaneseAuctionSheet {...sheetData} highlightSection="notes" />
                        </div>
                    </div>
                </CameraMove>
                <AbsoluteFill className="flex justify-end items-center pr-20">
                    <div className="bg-white/90 p-6 rounded-lg shadow-xl border-r-8 border-yellow-500 text-right">
                        <KineticText text="4. INSPECTOR NOTES" type="slide" delay={0} color={DARK_BLUE} className="text-5xl font-black" />
                        <div className="text-red-600 font-bold text-2xl mt-2 animate-pulse">DEAL BREAKERS!</div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 6: Photos - "Halafu photos..." (16.8s - 20.2s) [504 - 606] (Dur: 102) --- */}
            <Sequence from={504} durationInFrames={102}>
                <AbsoluteFill className="bg-gray-900 flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-4 p-8 w-full max-w-4xl">
                        <Img src={staticFile("assets/global/scene_5_assets/asset_00.png")} className="rounded-lg shadow-lg border-2 border-white/20 object-cover h-64 w-full" />
                        <Img src={staticFile("assets/global/scene_5_assets/asset_01.png")} className="rounded-lg shadow-lg border-2 border-white/20 object-cover h-64 w-full" />
                        <Img src={staticFile("assets/global/scene_5_assets/asset_02.png")} className="rounded-lg shadow-lg border-2 border-white/20 object-cover h-64 w-full" />
                        <Img src={staticFile("assets/global/scene_5_assets/asset_03.png")} className="rounded-lg shadow-lg border-2 border-white/20 object-cover h-64 w-full" />
                    </div>
                    <AbsoluteFill className="flex items-center justify-center">
                        <div className="bg-black/70 p-8 rounded-xl backdrop-blur-md">
                            <KineticText text="5. PICTURES MATCH?" type="scale" delay={0} color="white" className="text-6xl font-black text-center" />
                        </div>
                    </AbsoluteFill>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 7: Conclusion - "Kama grade... agree, poa." (20.2s - 25.4s) [606 - 759] (Dur: 153) --- */}
            <Sequence from={606} durationInFrames={153}>
                <AbsoluteFill className="flex flex-col items-center justify-center bg-green-50">
                    <div className="grid grid-cols-2 gap-8 mb-8 opacity-50 blur-sm scale-75">
                        <div className="bg-white p-4 border border-green-200">GRADE</div>
                        <div className="bg-white p-4 border border-green-200">MAP</div>
                        <div className="bg-white p-4 border border-green-200">NOTES</div>
                        <div className="bg-white p-4 border border-green-200">PHOTOS</div>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white p-12 rounded-full shadow-2xl border-8 border-green-500 transform scale-150">
                            <KineticText text="POA" type="scale" delay={10} color="#15803d" className="text-8xl font-black" />
                        </div>
                    </div>

                    <Sequence from={20}>
                        <div className="absolute top-1/4 left-1/4 text-6xl text-green-500 font-bold">✓</div>
                        <div className="absolute top-1/4 right-1/4 text-6xl text-green-500 font-bold">✓</div>
                        <div className="absolute bottom-1/4 left-1/4 text-6xl text-green-500 font-bold">✓</div>
                        <div className="absolute bottom-1/4 right-1/4 text-6xl text-green-500 font-bold">✓</div>
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQ 8: Trap - "Kama havikubaliani..." (25.4s - 30.2s) [759 - 907] (Dur: 148) --- */}
            <Sequence from={759} durationInFrames={148}>
                <AbsoluteFill className="bg-slate-900 flex flex-col items-center justify-center">
                    <div className="relative">
                        <KineticText text="DON'T GET" type="slide" delay={0} color="white" className="text-6xl font-bold opacity-70" />
                        <KineticText text="TRAPPED" type="scale" delay={10} color="#ef4444" className="text-9xl font-black tracking-tighter shadow-red-500 drop-shadow-lg" />

                        <div className="absolute -inset-10 border-4 border-red-600 rounded-lg animate-pulse opacity-50"></div>
                        <div className="absolute -top-24 left-1/2 transform -translate-x-1/2 text-8xl">⚠️</div>
                    </div>
                </AbsoluteFill>
            </Sequence>
        </AbsoluteFill>
    );
};
