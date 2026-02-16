
import React from 'react';
import { Composition, Sequence } from 'remotion';
import './index.css';
import { Scene1 } from './scene_1';
import { Scene10 } from './scene_10/Scene10';
import { Scene11 } from './scene_11/Scene11';
import { Scene12 } from './scene_12/Scene12';
import { Scene2 } from './scene_2/Scene2';
import { Scene3 } from './scene_3/Scene3';
import { Scene4 } from './scene_4/Scene4';
import { Scene5 } from './scene_5/Scene5';
import { Scene6 } from './scene_6/Scene6';
import { Scene7 } from './scene_7/Scene7';
import { Scene8 } from './scene_8/Scene8';
import { Scene9 } from './scene_9/Scene9';

export const RemotionRoot: React.FC = () => {
    return (
        <>
            <Composition
                id="Scene1"
                component={Scene1}
                durationInFrames={700}
                fps={30}
                width={1920}
                height={1080}
            />
            <Composition
                id="Scene2"
                component={Scene2}
                durationInFrames={400} // ~13.3s * 30fps
                fps={30}
                width={1920}
                height={1080}
            />
            <Composition
                id="Scene3"
                component={Scene3}
                durationInFrames={854} // ~28.5s * 30fps
                fps={30}
                width={1920}
                height={1080}
            />
            <Composition
                id="Scene4"
                component={Scene4}
                durationInFrames={860} // ~28.6s * 30fps
                fps={30}
                width={1920}
                height={1080}
            />
            <Composition
                id="Scene5-Tanzania"
                component={Scene5}
                durationInFrames={907} // ~30.2s * 30fps
                fps={30}
                width={1920}
                height={1080}
            />

            <Composition
                id="Scene6-Tanzania"
                component={Scene6}
                durationInFrames={5215} // ~173.8s * 30fps
                fps={30}
                width={1920}
                height={1080}
            />

            <Composition
                id="Scene7-Tanzania"
                component={Scene7}
                durationInFrames={1547} // ~51.5s * 30fps
                fps={30}
                width={1920}
                height={1080}
            />

            <Composition
                id="Scene8-Tanzania"
                component={Scene8}
                durationInFrames={3882} // ~129s * 30fps
                fps={30}
                width={1920}
                height={1080}
            />

            <Composition
                id="Scene9-ProAnalysis"
                component={Scene9}
                durationInFrames={1305} // ~43.5s * 30fps
                fps={30}
                width={1920}
                height={1080}
            />

            <Composition
                id="Scene10-ScaryGrades"
                component={Scene10}
                durationInFrames={1131} // ~37.7s * 30fps
                fps={30}
                width={1920}
                height={1080}
            />

            <Composition
                id="Scene11-InspectorNotes"
                component={Scene11}
                durationInFrames={1202} // ~40.1s * 30fps
                fps={30}
                width={1920}
                height={1080}
            />
            <Composition
                id="Scene12-QuickSystem"
                component={Scene12}
                durationInFrames={826} // ~27.5s * 30fps
                fps={30}
                width={1920}
                height={1080}
            />

            {/* Full Video Composition */}
            <Composition
                id="FullVideo"
                component={() => (
                    <>
                        <Sequence from={0} durationInFrames={700}>
                            <Scene1 />
                        </Sequence>
                        <Sequence from={680} durationInFrames={400}>
                            <Scene2 />
                        </Sequence>
                        <Sequence from={1080} durationInFrames={854}>
                            <Scene3 />
                        </Sequence>
                        <Sequence from={1900} durationInFrames={860}>
                            <Scene4 />
                        </Sequence>
                        <Sequence from={2760} durationInFrames={907}>
                            <Scene5 />
                        </Sequence>
                        <Sequence from={3667} durationInFrames={5215}>
                            <Scene6 />
                        </Sequence>
                        <Sequence from={8882} durationInFrames={1547}>
                            <Scene7 />
                        </Sequence>
                        <Sequence from={10429} durationInFrames={3882}>
                            <Scene8 />
                        </Sequence>
                        <Sequence from={14311} durationInFrames={1305}>
                            <Scene9 />
                        </Sequence>
                        <Sequence from={15616} durationInFrames={1131}>
                            <Scene10 />
                        </Sequence>
                        <Sequence from={16747} durationInFrames={1202}>
                            <Scene11 />
                        </Sequence>
                        <Sequence from={17949} durationInFrames={826}>
                            <Scene12 />
                        </Sequence>
                    </>
                )}
                durationInFrames={18775} // 17949 + 826
                fps={30}
                width={1920}
                height={1080}
            />
        </>
    );
};
