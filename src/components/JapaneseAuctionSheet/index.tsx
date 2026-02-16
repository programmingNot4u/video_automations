import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * Japanese Auction Sheet Component (USS Style)
 * Single-file, zero-dependency, pure Tailwind CSS.
 */

export interface JapaneseAuctionSheetProps {
    // Header
    lotNumber: string;
    auctionDate?: string;

    // Car History / Details
    history?: 'Private' | 'Rental' | 'Other';
    engineCC?: string;
    carName: string;
    chassisCode: string;
    modelYear: string;
    doors?: string;
    gradeVariant?: string;

    // Grading
    totalGrade: string;
    interiorGrade: string;

    // Registration / Specs
    registrationYear?: string;
    registrationMonth?: string;
    mileage: string;
    mileageCondition?: 'Km' | 'Miles' | '?';
    colorName: string;
    colorCode?: string;
    colorChange?: boolean;
    fuel?: 'Petrol' | 'Diesel' | 'Other';
    transmission?: string;
    ac?: string;

    // Validity
    inspectionMonth?: string;
    inspectionDay?: string;

    // Options (Booleans)
    options: {
        sunroof?: boolean;
        leather?: boolean;
        nav?: boolean;
        powerSteering?: boolean;
        powerWindows?: boolean;
        tv?: boolean;
        airbag?: boolean;
        alloyWheel?: boolean;
    };

    // Notes
    salesPoints: string[];
    notes: string;

    // Footer
    registrationNo?: string;

    // Diagram Marks
    marks?: Array<{
        x: number; // 0-100%
        y: number; // 0-100%
        label: string;
    }>;

    // Active Highlight Section (for animation/focus)
    highlightSection?: 'grade' | 'interior' | 'map' | 'notes' | null;
}

export const JapaneseAuctionSheet: React.FC<JapaneseAuctionSheetProps> = ({
    lotNumber,
    auctionDate = '',
    history = 'Private',
    engineCC = '',
    carName,
    chassisCode,
    modelYear,
    doors = '',
    gradeVariant = '',
    totalGrade,
    interiorGrade,
    registrationYear = '',
    registrationMonth = '',
    mileage,
    mileageCondition = 'Km',
    colorName,
    colorCode = '',
    colorChange = false,
    fuel = 'Petrol',
    transmission = '',
    ac = '',
    inspectionMonth = '',
    inspectionDay = '',
    options,
    salesPoints = [],
    notes,
    registrationNo = '',
    marks = [],
    highlightSection = null,
}) => {

    // Helper to apply highlight styles if section matches
    const getHighlightClass = (section: string) => {
        if (highlightSection === section) {
            return "relative z-20 ring-4 ring-offset-2 ring-red-500 shadow-[0_0_15px_rgba(239,68,68,0.6)] bg-yellow-50/30 transition-all duration-300";
        }
        return "";
    };


    // --- ANIMATION HELPERS ---
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const AnimatedBlock = ({ delay, children, className = "" }: { delay: number, children: React.ReactNode, className?: string }) => {
        const spr = spring({
            frame: frame - delay,
            fps,
            config: { damping: 200 }
        });

        const opacity = interpolate(spr, [0, 1], [0, 1]);
        const translateY = interpolate(spr, [0, 1], [10, 0]);
        const scale = interpolate(spr, [0, 1], [0.95, 1]);

        return (
            <div style={{ opacity, transform: `translateY(${translateY}px) scale(${scale})` }} className={className}>
                {children}
            </div>
        );
    };

    // --- SVG CAR DIAGRAM (USS Style) ---
    // Top-down view, schematic
    const CarDiagram = () => (
        <svg viewBox="0 0 200 300" className="w-full h-full" fill="none" stroke="black" strokeWidth="1.5">
            {/* Definitions for re-use if needed, but keeping simple */}

            {/* Wheels (Simple rounded rects sticking out) */}
            <rect x="15" y="50" width="15" height="40" rx="4" />
            <rect x="170" y="50" width="15" height="40" rx="4" />
            <rect x="15" y="210" width="15" height="40" rx="4" />
            <rect x="170" y="210" width="15" height="40" rx="4" />

            {/* Main Body Shape */}
            {/* Hood Area */}
            <path d="M40 40 Q 100 20 160 40 L 165 90 L 35 90 Z" />
            {/* Cabin Area */}
            <path d="M35 90 L 30 220 L 40 270 Q 100 285 160 270 L 170 220 L 165 90" />

            {/* Windshield */}
            <path d="M40 90 Q 100 80 160 90 L 155 110 Q 100 100 45 110 Z" />

            {/* Rear Window */}
            <path d="M40 210 Q 100 220 160 210 L 155 190 Q 100 200 45 190 Z" />

            {/* Roof Lines */}
            <path d="M45 110 L 45 190" strokeDasharray="2,2" />
            <path d="M155 110 L 155 190" strokeDasharray="2,2" />

            {/* Side Mirrors */}
            <path d="M35 95 L 15 90 L 15 105 Z" fill="none" />
            <path d="M165 95 L 185 90 L 185 105 Z" fill="none" />

            {/* Bumpers */}
            <path d="M40 40 Q 100 25 160 40" />
            <path d="M40 270 Q 100 285 160 270" />
            <path d="M45 275 Q 100 290 155 275" />

            {/* Door Cutouts */}
            <line x1="165" y1="140" x2="170" y2="140" />
            <line x1="30" y1="140" x2="35" y2="140" />

        </svg>
    );

    const CheckBox = ({ label, checked }: { label: string, checked?: boolean }) => (
        <div className="flex-1 flex flex-col items-center justify-center border-r border-b last:border-r-0 border-gray-400 relative">
            <span className="z-10 text-[10px] font-bold text-center leading-none">{label}</span>
            {checked && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <spring
                        from={{ scale: 0, opacity: 0 }}
                        to={{ scale: 1, opacity: 0.8 }}
                        config={{ tension: 200, friction: 10 }}
                    >
                        <div className="w-6 h-6 rounded-full border-2 border-orange-500 opacity-80" />
                    </spring>
                </div>
            )}
        </div>
    );

    return (
        <div className="w-full max-w-[800px] aspect-[1/1.4] mx-auto bg-white text-black font-sans box-border border border-gray-600 relative flex flex-col p-1">

            {/* ---------------- HEADER SECTION ---------------- */}
            <div className="flex justify-between items-end border-b-2 border-black pb-1 mb-1">
                <div className="flex gap-4 items-end">
                    <div className="border border-black px-2 flex flex-col items-center w-16">
                        <span className="text-[9px] font-bold">Month</span>
                        <span className="text-sm font-bold">{auctionDate?.split('-')[1] || ''}</span>
                    </div>
                    <div className="border border-black px-2 flex flex-col items-center w-16">
                        <span className="text-[9px] font-bold">Day</span>
                        <span className="text-sm font-bold">{auctionDate?.split('-')[2] || ''}</span>
                    </div>
                    <h1 className="text-3xl font-black tracking-wide pl-2">AUCTION SHEET</h1>
                </div>
            </div>

            {/* ---------------- TOP GRID ---------------- */}
            <AnimatedBlock delay={5} className="flex h-32 mb-1 gap-1">
                {/* LOT NO */}
                <div className="w-24 border-2 border-black flex flex-col">
                    <span className="text-[9px] pl-1 font-bold">No</span>
                    <div className="flex-1 flex items-center justify-center">
                        <span className="text-5xl font-black text-blue-900">{lotNumber}</span>
                    </div>
                </div>

                {/* CAR INFO HEADER */}
                <div className="flex-1 border-2 border-black flex flex-col">
                    {/* ... (Car Info Layout) ... */}
                    <div className="flex-1 flex border-b border-black">
                        <div className="flex-[2] border-r border-black p-1">
                            <div className="flex justify-between text-[9px] font-bold">
                                <span>Car History</span>
                                <span>Others</span>
                            </div>
                            <div className="font-bold text-xs mt-1">
                                {history}
                            </div>
                        </div>
                        <div className="flex-1 border-r border-black p-1 relative">
                            <span className="text-[9px] font-bold">Engine Size</span>
                            <div className="absolute bottom-1 right-1 font-bold text-sm">{engineCC} cc</div>
                        </div>
                        <div className="flex-1 p-1">
                            <span className="text-[9px] font-bold">Model</span>
                        </div>
                    </div>
                    <div className="flex-1 flex">
                        <div className="w-20 border-r border-black p-1 text-[9px] font-bold leading-tight">
                            First Registration Year
                            <div className="text-center text-lg mt-1">{registrationYear}</div>
                        </div>
                        <div className="flex-[2] border-r border-black p-1 relative">
                            <span className="text-[9px] font-bold">Car Name</span>
                            <div className="text-center text-xl font-bold uppercase mt-1">{carName}</div>
                        </div>
                        <div className="flex-1 border-r border-black p-1 relative">
                            <span className="text-[9px] font-bold">Style</span>
                            <div className="text-center font-bold mt-2">{doors}</div>
                        </div>
                        <div className="flex-1 p-1 relative">
                            <span className="text-[9px] font-bold">Variant</span>
                            <div className="text-center font-bold text-xs mt-2">{gradeVariant}</div>
                        </div>
                    </div>
                </div>

                {/* GRADING */}
                <div className={`w-20 border-2 border-black flex flex-col ${getHighlightClass('grade')}`}>
                    <div className="flex-1 border-b border-black relative">
                        <div className="bg-black text-white text-[9px] text-center font-bold">Total Grading</div>
                        <div className="absolute inset-0 flex items-center justify-center text-4xl font-black text-blue-800 pt-3">
                            {totalGrade}
                        </div>
                    </div>
                    <div className={`h-8 flex flex-col items-center justify-center relative ${getHighlightClass('interior')}`}>
                        <span className="text-[8px] font-bold leading-none">Interior</span>
                        <span className="text-lg font-bold leading-none">{interiorGrade}</span>
                    </div>
                </div>
            </AnimatedBlock>

            {/* ---------------- MIDDLE SECTION ---------------- */}
            <div className="flex flex-1 gap-1">

                {/* LEFT COLUMN */}
                <AnimatedBlock delay={10} className="w-56 flex flex-col gap-1">
                    {/* Specs Grid */}
                    <div className="border-2 border-black text-xs">
                        {/* ... (Specs Rows) ... */}
                        <div className="flex border-b border-black h-8">
                            <div className="flex-1  font-bold flex items-center pl-1">Registration</div>
                            <div className="w-10 border-l border-black flex items-center justify-center font-bold">{registrationYear}</div>
                            <div className="w-10 border-l border-black flex items-center justify-center font-bold">{registrationMonth}</div>
                        </div>
                        {/* ... (Other Rows) ... */}
                        <div className="flex border-b border-black h-10">
                            <div className="w-16 font-bold flex items-center pl-1">Mileage</div>
                            <div className="flex-1 border-l border-dashed border-black flex items-center justify-end pr-1 text-lg font-bold">{mileage}</div>
                            <div className="w-8 border-l border-dashed border-black flex flex-col justify-center items-center text-[9px]">
                                <span className={mileageCondition === 'Km' ? 'font-bold' : 'opacity-20'}>Km</span>
                                <span className={mileageCondition === 'Miles' ? 'font-bold' : 'opacity-20'}>Mile</span>
                            </div>
                        </div>
                        <div className="flex border-b border-black h-10">
                            <div className="flex-1 border-r border-black relative">
                                <div className="flex justify-between px-1 text-[8px]"><span>Original</span><span>Altered to</span></div>
                                <div className="text-center font-bold mt-1 uppercase">{colorName}</div>
                                {colorChange && <span className="absolute bottom-1 right-1">→</span>}
                            </div>
                            <div className="w-16 p-1 relative">
                                <span className="text-[8px] font-bold">Color No.</span>
                                <div className="text-center font-bold">{colorCode}</div>
                            </div>
                        </div>
                        <div className="flex border-b border-black h-8">
                            <div className="flex-1 flex items-center justify-around font-bold text-[9px]">
                                <span className={fuel === 'Petrol' ? 'bg-black text-white px-1' : ''}>Petrol</span>
                                <span className={fuel === 'Diesel' ? 'bg-black text-white px-1' : ''}>Diesel</span>
                            </div>
                            <div className="w-16 border-l border-black text-[8px] p-0.5 leading-tight">
                                Interior Color
                            </div>
                        </div>
                        <div className="flex h-12">
                            <div className="flex-1 border-r border-black p-0.5 text-[8px]">
                                Model Year
                                <div className="text-center text-xs font-bold mt-1">{modelYear}</div>
                            </div>
                            <div className="flex-1 border-r border-black p-0.5 text-[8px]">
                                Dealer/Parallel
                                <div className="text-center font-bold mt-1">D</div>
                            </div>
                            <div className="flex-1 p-0.5 text-[8px]">
                                Steering
                                <div className="text-center font-bold mt-1">Right</div>
                            </div>
                        </div>
                    </div>

                    {/* Notes Area */}
                    <div className="flex-1 border border-black relative p-1 mt-1">
                        <div className="flex items-center gap-1 mb-1">
                            <span className="text-lg font-bold">◎</span>
                            <span className="font-bold text-xs">Notes</span>
                        </div>
                        <div className="text-[9px] flex gap-1 mb-1">
                            <span className="border border-black px-1">Fuel Type</span>
                            <span className="border border-black px-1">Exterior Color</span>
                        </div>
                    </div>

                    {/* Assessor Report */}
                    <div className={`flex-[2] relative p-1 mt-1 ${getHighlightClass('notes')}`}>
                        <div className="flex items-center gap-1 mb-1">
                            <span className="text-lg font-bold">◎</span>
                            <span className="font-bold text-xs">Assessor's Report</span>
                        </div>
                        <div className="font-handwriting text-sm whitespace-pre-wrap leading-tight text-gray-800">
                            {notes}
                        </div>
                    </div>
                </AnimatedBlock>

                {/* MIDDLE COLUMN */}
                <AnimatedBlock delay={15} className="w-32 flex flex-col gap-1">
                    <div className="border-2 border-black h-20 relative">
                        <span className="p-1 text-xs font-bold">Transmission</span>
                        <div className="text-center text-lg font-bold mt-2">{transmission}</div>
                        <div className="absolute bottom-0 left-0 w-full h-8 border-t border-black flex">
                            <div className="flex-1 flex items-center justify-center font-bold text-xl">{ac}</div>
                        </div>
                    </div>

                    {/* Validity */}
                    <div className="border border-black h-12 text-[9px] p-0.5 relative">
                        Validity of document
                        <div className="flex items-end justify-center h-full pb-1 gap-2 font-bold text-xs">
                            <span>{inspectionMonth} M</span>
                            <span>{inspectionDay} D</span>
                        </div>
                    </div>

                    <div className="border border-black h-8 flex items-center justify-between px-1 text-[9px]">
                        <span>Seating</span>
                        <span className="font-bold text-sm">4</span>
                        <span>ppl</span>
                    </div>

                </AnimatedBlock>

                {/* RIGHT COLUMN */}
                <AnimatedBlock delay={20} className="flex-1 flex flex-col gap-1">
                    {/* Options Grid */}
                    <div className="border-2 border-black grid grid-cols-3 grid-rows-3 h-24">
                        <CheckBox label="SR" checked={options.sunroof} />
                        <CheckBox label="Aw" checked={options.alloyWheel} />
                        <CheckBox label="PS" checked={options.powerSteering} />

                        <CheckBox label="PW" checked={options.powerWindows} />
                        <CheckBox label="Leather" checked={options.leather} />
                        <CheckBox label="TV" checked={options.tv} />

                        <CheckBox label="Navi" checked={options.nav} />
                        <CheckBox label="Airbag" checked={options.airbag} />
                        <div className="flex-1 border-gray-400 border-b border-gray-400" />
                    </div>

                    <div className="text-[9px] font-bold text-center">* Only circle genuine equipment</div>

                    {/* Sales Points */}
                    <div className="border-2 border-black h-24 p-1 relative">
                        <span className="font-bold text-xs">Sales Point</span>
                        <div className="mt-1 text-xs font-bold">
                            {salesPoints.map((p, i) => <div key={i}>• {p}</div>)}
                        </div>
                    </div>

                    {/* Car Diagram */}
                    <div className={`flex-1 border-0 relative font-mono text-xs ${getHighlightClass('map')}`}>
                        <CarDiagram />
                        {/* Render Marks */}
                        {marks.map((mark, i) => (
                            <div
                                key={i}
                                className="absolute text-red-600 font-bold bg-white/50 px-0.5 rounded leading-none border border-red-200"
                                style={{ left: `${mark.x}%`, top: `${mark.y}%`, transform: 'translate(-50%, -50%)' }}
                            >
                                {mark.label}
                            </div>
                        ))}
                    </div>
                </AnimatedBlock>
            </div>

            {/* ---------------- FOOTER ---------------- */}
            <AnimatedBlock delay={25} className="h-12 border-2 border-black mt-1 flex">
                <div className="w-16 border-r border-black p-1 text-[9px] font-bold">
                    Registration No.
                </div>
                <div className="flex-1 border-r border-black flex items-center pl-2 font-bold">
                    {registrationNo}
                </div>
                <div className="w-16 border-r border-black p-1 text-[9px] font-bold">
                    Chassis No.
                </div>
                <div className="flex-1 flex items-center pl-2 font-bold font-mono">
                    {chassisCode}
                </div>
            </AnimatedBlock>

            {/* Corner Stamp */}
            <div className="absolute bottom-16 right-4 w-12 h-12 rounded-full border-2 border-dashed border-gray-400 opacity-50" />
        </div>
    );
};
