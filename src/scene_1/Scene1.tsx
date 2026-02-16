
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Arrow, Background, SplitLayout, Typography } from '../components/Infographic';
import { JapaneseAuctionSheet } from '../components/JapaneseAuctionSheet';
import { THEME } from '../theme';

export const Scene1: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Asset Paths
    const audioPath = staticFile('/assets/global/scene_1_assets/script_audio.mp3');
    const mapImg = staticFile('/assets/global/scene_1_assets/asset_00.png');     // Map
    const sheetImg = staticFile('/assets/global/scene_1_assets/asset_01.png');   // 3D Sheet
    const happyImg = staticFile('/assets/global/scene_1_assets/asset_02.png');   // Happy/Safi
    const xrayImg = staticFile('/assets/global/scene_1_assets/asset_03.png');    // Hidden Defects
    const warnImg = staticFile('/assets/global/scene_1_assets/asset_04.png');    // Warning

    return (
        <AbsoluteFill className="bg-slate-50 font-sans text-slate-800">
            <Audio src={audioPath} />

            {/* --- BEAT 1: Map Connection (0s - 4.95s) -> 0 - 148 frames --- */}
            <Sequence from={0} durationInFrames={148}>
                {/* Dynamic Background for this beat */}
                <Background imageSrc={mapImg} />

                <SplitLayout
                    imageSrc={mapImg}
                    reverse={false}
                >
                    {/* Content Side */}
                    <div className="relative flex flex-col justify-center py-8">
                        <Typography text="FROM" variant="label" bg={THEME.colors.primary} className="mb-2 w-max" delay={5} />
                        <Typography text="JAPAN" variant="title" delay={15} />

                        <div className="my-4 pl-10">
                            <Arrow direction="down" size={80} color={THEME.colors.secondary} delay={30} />
                        </div>

                        <Typography text="TO" variant="label" bg={THEME.colors.success} className="mb-2 w-max" delay={45} />
                        <Typography text="UGANDA" variant="title" delay={50} color={THEME.colors.success} />
                    </div>
                </SplitLayout>
            </Sequence>

            {/* --- BEAT 2: Auction Sheet (4.95s - 9.9s) -> 148 - 297 frames (dur: 149) --- */}
            <Sequence from={148} durationInFrames={149}>
                <Background imageSrc={sheetImg} />

                <SplitLayout
                    reverse={true}
                    imageContent={
                        <div className="relative w-full h-full">
                            {/* 3D Sheet Background */}
                            <Img
                                src={sheetImg}
                                className="absolute w-full h-full object-cover opacity-30 blur-sm"
                            />
                            {/* Real Sheet Float */}
                            <div className="absolute inset-0 flex items-center justify-center transform scale-75 shadow-2xl origin-center">
                                <JapaneseAuctionSheet
                                    lotNumber="5592"
                                    carName="HARRIER"
                                    totalGrade="4.5"
                                    interiorGrade="A"
                                    mileage="32,000"
                                    colorName="PEARL"
                                    options={{ sunroof: true, alloyWheel: true }}
                                    salesPoints={["One Owner", "Navi", "Leather"]}
                                    notes="Small scratch on bumper"
                                    chassisCode="ZSU60-00001"
                                    modelYear="2018"
                                />
                            </div>
                        </div>
                    }
                >
                    <div className="flex flex-col items-start gap-4">
                        <Typography text="The Auction Sheet" variant="title" delay={10} className="text-5xl leading-tight" />
                        <Typography text="YOUR GUIDE" variant="label" bg={THEME.colors.secondary} delay={20} />

                        <div className="mt-8 relative w-full h-32">
                            <Arrow direction="left" size={100} color={THEME.colors.accent} delay={40} className="absolute left-0" />
                            <Typography text="GRADE 4.5" variant="highlight" className="absolute left-28 top-4" delay={50} color={THEME.colors.accent} />
                        </div>
                    </div>
                </SplitLayout>
            </Sequence>

            {/* --- BEAT 3: Safi Kabisa / Eri Perfect (9.9s - 16.3s) -> 297 - 490 frames (dur: 193) --- */}
            <Sequence from={297} durationInFrames={193}>
                <Background imageSrc={happyImg} />

                <SplitLayout imageSrc={happyImg} reverse={false}>
                    <div className="flex flex-col items-center gap-6">
                        <Typography text="ERI PERFECT!" variant="highlight" color={THEME.colors.success} delay={5} />
                        <Typography text="IT IS PERFECT" variant="label" bg={THEME.colors.success} delay={20} />

                        <div className="flex gap-4 mt-8">
                            <Typography text="👍" variant="title" delay={35} className="text-[8rem]" />
                            <Typography text="✨" variant="title" delay={45} className="text-[8rem]" />
                        </div>
                    </div>
                </SplitLayout>
            </Sequence>

            {/* --- BEAT 4: Reality / Hidden Defects (16.3s - 22.8s) -> 490 - ... --- */}
            <Sequence from={490}>
                <Background imageSrc={xrayImg} />

                <SplitLayout imageSrc={xrayImg} reverse={true}>
                    <div className="flex flex-col items-start gap-6">
                        <div className="flex items-center gap-4">
                            <Img src={warnImg} className="w-24 h-24 animate-pulse" />
                            <Typography text="WARNING" variant="highlight" color={THEME.colors.danger} delay={5} />
                        </div>

                        <Typography text="HIDDEN DEFECTS" variant="title" delay={20} className="text-4xl" />

                        <div className="flex flex-col gap-4 mt-4 w-full">
                            <div className="flex items-center gap-4 bg-white/50 p-4 rounded-xl shadow-sm border border-red-100">
                                <Arrow direction="right" size={50} color={THEME.colors.danger} delay={30} />
                                <Typography text="REPAINT (W2)" variant="label" bg={THEME.colors.danger} delay={35} />
                            </div>
                            <div className="flex items-center gap-4 bg-white/50 p-4 rounded-xl shadow-sm border border-red-100">
                                <Arrow direction="right" size={50} color={THEME.colors.danger} delay={50} />
                                <Typography text="RUST (S/C)" variant="label" bg={THEME.colors.danger} delay={55} />
                            </div>
                        </div>
                    </div>
                </SplitLayout>

                {/* Flash Overlay just on this sequence */}
                <AbsoluteFill
                    className="bg-red-600 mix-blend-overlay pointer-events-none"
                    style={{
                        opacity: interpolate(frame, [490, 500, 510, 520], [0, 0.2, 0, 0.2], { extrapolateRight: 'clamp' })
                    }}
                />
            </Sequence>

        </AbsoluteFill>
    );
};
