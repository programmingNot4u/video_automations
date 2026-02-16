
import React from 'react';
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Background } from '../components/Infographic';
import { JapaneseAuctionSheet } from '../components/JapaneseAuctionSheet';
import { KineticText } from '../scene_2/components/KineticText';

// Helper for cinematic camera moves
const CameraMove = ({ children, fromScale = 1, toScale = 1.1, fromX = 0, toX = 0, fromY = 0, toY = 0, rotate = 0 }) => {
    const frame = useCurrentFrame();
    const { durationInFrames } = useVideoConfig();

    // Smooth easing for cinematic feel
    const scale = interpolate(frame, [0, durationInFrames], [fromScale, toScale], { easing: Easing.bezier(0.33, 1, 0.68, 1) });
    const x = interpolate(frame, [0, durationInFrames], [fromX, toX], { easing: Easing.linear });
    const y = interpolate(frame, [0, durationInFrames], [fromY, toY], { easing: Easing.linear });

    return (
        <AbsoluteFill style={{ transform: `scale(${scale}) translate(${x}px, ${y}px) rotate(${rotate}deg)` }}>
            {children}
        </AbsoluteFill>
    );
};

// Helper for glassmorphism card (Light Theme Version)
const GlassCard = ({ children, className = "" }) => (
    <div className={`backdrop-blur-md bg-white/60 border border-blue-200 shadow-xl rounded-2xl p-8 ${className}`}>
        {children}
    </div>
);

export const Scene4: React.FC = () => {
    const frame = useCurrentFrame();

    // Assets
    // Assets
    const audioPath = staticFile('/assets/global/scene_4_assets/script_audio.mp3');
    const asset01 = staticFile('/assets/global/scene_4_assets/asset_01.png'); // Keep for backup
    const asset03 = staticFile('/assets/global/scene_4_assets/asset_03.png'); // Keep for backup

    const DARK_BLUE = '#172554'; // blue-950
    const BLUE_900 = '#1e3a8a';
    const BLUE_800 = '#1e40af';

    // Duration from config
    const { durationInFrames } = useVideoConfig();

    // Mock Data for the Sheet
    const sheetData = {
        lotNumber: "5023",
        auctionDate: "2023-10-24",
        history: "Private",
        engineCC: "1990",
        carName: "HARRIER",
        chassisCode: "ZSU60-123456",
        modelYear: "2018",
        doors: "5D",
        gradeVariant: "PREMIUM",
        totalGrade: "4.5",
        interiorGrade: "B",
        registrationYear: "2018",
        registrationMonth: "06",
        mileage: "45,230",
        colorName: "PEARL W",
        colorCode: "070",
        fuel: "Petrol",
        transmission: "FAT",
        ac: "AAC",
        inspectionMonth: "06",
        inspectionDay: "20",
        options: {
            sunroof: true,
            leather: true,
            nav: true,
            powerSteering: true,
            powerWindows: true,
            airbag: true,
            alloyWheel: true,
            tv: true
        },
        salesPoints: ["One Owner", "Modellista Aero", "Power Back Door", "JBL Sound"],
        notes: "Minor scratches on body.\nInterior trim clean.\nEngine sound good.",
        marks: [
            { x: 20, y: 30, label: "A1" },
            { x: 80, y: 30, label: "U1" },
            { x: 50, y: 80, label: "W1" }
        ]
    };

    return (
        <AbsoluteFill className="bg-slate-50 font-sans text-blue-950">
            <Sequence from={0} durationInFrames={durationInFrames}>
                <Audio src={audioPath} volume={1} />
            </Sequence>
            <Background showGrid={true} />

            {/* --- SEQUENCE 1: THE REVEAL (0s - 4.54s) [0 - 136 frames] --- */}
            {/* "Auction sheet ya Japan ye report y’okukebera ekoleddwa auction house." */}
            <Sequence from={0} durationInFrames={136}>
                <CameraMove fromScale={0.8} toScale={0.9} rotate={-1}>
                    <div className="w-full h-full flex items-center justify-center opacity-20 blur-[2px]">
                        <JapaneseAuctionSheet {...sheetData} />
                    </div>
                </CameraMove>
                <AbsoluteFill className="flex flex-col items-center justify-center">
                    <div className="relative">
                        <KineticText
                            text="AUCTION SHEET"
                            type="slide"
                            delay={10}
                            stagger={3}
                            color={DARK_BLUE}
                            className="text-8xl font-black tracking-tighter drop-shadow-sm"
                        />
                        <div className="absolute -bottom-4 right-0 w-full h-2 bg-blue-900 shadow-lg animate-pulse" />
                    </div>
                    <div className="mt-8 flex gap-4 items-baseline">
                        <KineticText text="RIPOTI" type="fade" delay={30} color={BLUE_900} className="text-4xl font-light tracking-[0.3em]" />
                        <KineticText text="Y'OKUKEBERA" type="scale" delay={40} color={BLUE_800} className="text-5xl font-bold tracking-[0.1em]" />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQUENCE 2: CONDITION & RATING (4.54s - 9.178s) [136 - 275 frames] --- */}
            {/* "Egattako mu bufunze condition y’emmotoka gy’olabako, rating y’omu" */}
            <Sequence from={136} durationInFrames={139}>
                <AbsoluteFill className="flex flex-row">
                    {/* Left Panel: Dynamic Sheet */}
                    <div className="w-1/2 h-full relative overflow-hidden border-r border-blue-200 bg-white">
                        <CameraMove fromScale={1.2} toScale={1.0} fromX={-50} toX={0}>
                            <div className="w-full h-full flex items-center justify-center p-8">
                                <JapaneseAuctionSheet {...sheetData} />
                            </div>
                        </CameraMove>
                    </div>

                    {/* Right Panel: Data */}
                    <div className="w-1/2 h-full bg-slate-50 flex flex-col justify-center px-16 gap-12">
                        <div className="flex flex-col">
                            <span className="text-blue-900 font-mono text-xl mb-2 tracking-widest uppercase">01. Condition</span>
                            <KineticText text="CONDITION" type="slide" delay={10} color={DARK_BLUE} className="text-6xl font-black leading-none" />
                            <KineticText text="Y'EMMOTOKA" type="fade" delay={15} color={BLUE_900} className="text-4xl font-bold mt-2" />
                        </div>
                        <div className="h-px w-32 bg-blue-900" />
                        <div className="flex flex-col">
                            <span className="text-blue-900 font-mono text-xl mb-2 tracking-widest uppercase">02. Rating</span>
                            <div className="flex items-baseline gap-4">
                                <KineticText text="RATING" type="fade" delay={25} color={BLUE_900} className="text-5xl font-bold" />
                                <span className="text-6xl text-blue-900 drop-shadow-md">★★★★☆</span>
                            </div>
                        </div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQUENCE 3: INTERIOR, EXTERIOR, DIAGRAM (9.178s - 13.816s) [275 - 414 frames] --- */}
            {/* "ndani ne ku bweru, diagram ya damage, n’ebiwandiiko bya inspector." */}
            <Sequence from={275} durationInFrames={139}>
                <CameraMove fromScale={1.5} toScale={1.7} toY={100} toX={200}>
                    {/* Focus on sheet areas */}
                    <div className="w-full h-full flex items-center justify-center opacity-10">
                        <JapaneseAuctionSheet {...sheetData} />
                    </div>
                </CameraMove>

                <AbsoluteFill className="flex justify-center items-center gap-16">
                    <GlassCard className="transform hover:scale-105 transition-transform duration-700">
                        <div className="text-blue-800 text-sm tracking-widest mb-2 font-mono uppercase">Interior</div>
                        <KineticText text="NDANI" type="scale" delay={10} color={DARK_BLUE} className="text-6xl font-black" />
                    </GlassCard>

                    <div className="h-32 w-px bg-blue-300" />

                    <GlassCard className="transform hover:scale-105 transition-transform duration-700">
                        <div className="text-blue-800 text-sm tracking-widest mb-2 font-mono uppercase">Exterior</div>
                        <KineticText text="BWERU" type="scale" delay={20} color={DARK_BLUE} className="text-6xl font-black" />
                    </GlassCard>
                </AbsoluteFill>

                <AbsoluteFill className="top-[70%] flex flex-col items-center">
                    <div className="bg-white/80 border border-blue-900 text-blue-900 px-10 py-4 rounded-full shadow-lg backdrop-blur-sm mb-4">
                        <KineticText text="DIAGRAM YA DAMAGE" type="slide" delay={40} color={DARK_BLUE} className="text-3xl font-black tracking-wide" />
                    </div>
                    <KineticText text="& INSPECTOR NOTES" type="fade" delay={50} color={BLUE_800} className="text-xl font-bold" />
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQUENCE 4: COMPLEXITY / FORMATS (13.816s - 18.256s) [414 - 548 frames] --- */}
            {/* "Naye kino kye kikulu: formats za auction ziba za..." */}
            <Sequence from={414} durationInFrames={134}>
                <AbsoluteFill className="bg-slate-50 flex flex-col items-center justify-center overflow-hidden">
                    {/* Floating Sheets Background */}
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="absolute opacity-20"
                            style={{
                                top: `${Math.random() * 80 + 10}%`,
                                left: `${Math.random() * 80 + 10}%`,
                                transform: `rotate(${Math.random() * 40 - 20}deg) scale(${0.4 + Math.random() * 0.4})`,
                                zIndex: 0
                            }}>
                            <div className="w-[600px] h-[800px] bg-white shadow-xl scale-50">
                                <JapaneseAuctionSheet {...sheetData} lotNumber={`${5000 + i}`} />
                            </div>
                        </div>
                    ))}

                    <div className="z-10 text-center relative">
                        <KineticText
                            text="KINO KIKULU"
                            type="scale"
                            delay={5}
                            color={BLUE_900}
                            className="text-4xl font-bold bg-blue-100 px-4 py-1 rounded inline-block mb-4"
                        />
                        <div className="relative">
                            <KineticText
                                text="FORMATS"
                                type="slide"
                                delay={15}
                                color={DARK_BLUE}
                                className="text-9xl font-black relative z-20 drop-shadow-sm"
                            />
                            <KineticText
                                text="ZA NJAWULO"
                                type="slide"
                                delay={25}
                                color={BLUE_800}
                                className="text-6xl font-bold mt-2"
                            />
                        </div>
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQUENCE 5: GRADING COMPARISON (18.256s - 22.697s) [548 - 681 frames] --- */}
            {/* "...njawulo, era grading esobola okwawukana katono mu auction groups." */}
            <Sequence from={548} durationInFrames={133}>
                <AbsoluteFill className="flex flex-row">
                    <div className="w-1/2 h-full bg-slate-100 flex flex-col items-center justify-center border-r border-blue-200 relative overflow-hidden">
                        {/* Sheet Background A */}
                        <div className="absolute inset-0 opacity-5 scale-150 blur-sm pointer-events-none">
                            <JapaneseAuctionSheet {...sheetData} totalGrade="4.5" />
                        </div>
                        <div className="absolute top-0 left-0 w-full h-2 bg-blue-900" />
                        <span className="text-2xl font-bold text-blue-900 mb-4 tracking-widest z-10">AUCTION A</span>
                        <span className="text-[12rem] font-black leading-none text-blue-950 z-10">4.5</span>
                    </div>
                    <div className="w-1/2 h-full bg-slate-50 flex flex-col items-center justify-center relative overflow-hidden">
                        {/* Sheet Background B */}
                        <div className="absolute inset-0 opacity-5 scale-150 blur-sm pointer-events-none">
                            <JapaneseAuctionSheet {...sheetData} totalGrade="4.0" />
                        </div>
                        <div className="absolute bottom-0 right-0 w-full h-2 bg-blue-900" />
                        <span className="text-2xl font-bold text-blue-900 mb-4 tracking-widest z-10">AUCTION B</span>
                        <span className="text-[12rem] font-black leading-none text-blue-900 z-10">4.0</span>
                    </div>

                    <AbsoluteFill className="flex items-center justify-center">
                        <div className="bg-blue-900 text-white w-24 h-24 rounded-full flex items-center justify-center text-5xl font-bold shadow-xl border-4 border-white transform rotate-12 z-20">
                            ≠
                        </div>
                    </AbsoluteFill>
                </AbsoluteFill>

                <AbsoluteFill className="top-24 w-full text-center z-30">
                    <KineticText
                        text="GRADING EKYUKA"
                        type="fade"
                        delay={10}
                        color={DARK_BLUE}
                        className="text-5xl font-black bg-white/90 px-8 py-4 inline-block rounded-lg shadow-sm backdrop-blur"
                    />
                </AbsoluteFill>
            </Sequence>

            {/* --- SEQUENCE 6: CONCLUSION (22.697s - 28.607s) [681 - 858 frames] --- */}
            {/* "Kale, sheet ogiteeke nga clue erongoseddwa, si guarantee ya magic." */}
            <Sequence from={681} durationInFrames={178}>
                <CameraMove fromScale={0.9} toScale={1.0}>
                    <div className="w-full h-full flex items-center justify-center opacity-20 blur-[1px]">
                        <JapaneseAuctionSheet {...sheetData} />
                    </div>
                </CameraMove>

                <AbsoluteFill className="flex flex-col items-center justify-center">
                    <div className="mb-16">
                        <KineticText
                            text="CLUE ERONGOSEDDWA"
                            type="slide"
                            delay={10}
                            stagger={1}
                            color={BLUE_900}
                            className="text-6xl font-bold text-center"
                        />
                    </div>

                    <Sequence from={50}>
                        <div className="relative group">
                            <div className="absolute -inset-2 bg-blue-100 rounded-lg transform -rotate-1" />
                            <div className="relative border-4 border-blue-900 px-16 py-8 rounded-lg transform rotate-2">
                                <KineticText
                                    text="SI GUARANTEE"
                                    type="scale"
                                    delay={0}
                                    color={DARK_BLUE}
                                    className="text-7xl font-black tracking-widest uppercase"
                                />
                                <KineticText
                                    text="YA MAGIC"
                                    type="fade"
                                    delay={10}
                                    color={BLUE_800}
                                    className="text-4xl font-bold tracking-widest mt-2 text-center"
                                />
                            </div>
                        </div>
                    </Sequence>
                </AbsoluteFill>
            </Sequence>

        </AbsoluteFill>
    );
};
