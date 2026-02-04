import React from "react";
import { Composition, Folder } from "remotion";
import "./loadFonts";
import { BrollIntro } from "./ExampleBrollIntro";
import { Scene1_TimeSavings } from "./components/ExampleScene1_TimeSavings";
import { Scene2_VCSReveal } from "./components/ExampleScene2_VCSReveal";
import { Scene3_FrustrationEliminated } from "./components/ExampleScene3_FrustrationEliminated";
import { Scene4_SpeedComparison } from "./components/ExampleScene4_SpeedComparison";
import { Scene5_ThreePhases } from "./components/ExampleScene5_ThreePhases";
import { Scene6_VCSSequential } from "./components/ExampleScene6_VCSSequential";
import { Scene7_SPhaseEmphasis } from "./components/ExampleScene7_SPhaseEmphasis";
import { Scene8_RetentionCTA } from "./components/ExampleScene8_RetentionCTA";
import { VIDEO } from "./theme";

const FPS = VIDEO.fps;
const W = VIDEO.width;
const H = VIDEO.height;

// Total duration: sum of scenes minus transitions
// 8 scenes, 7 transitions of 12 frames each = 84 frames of overlap
// Scene durations: 150+90+120+210+150+120+240+90 = 1170 frames
// Total: 1170 - 84 = 1086 frames (~36.2s)
const TOTAL_DURATION = 1086;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Main composition: full intro B-roll sequence */}
      <Composition
        id="BrollIntro"
        component={BrollIntro}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={W}
        height={H}
      />

      {/* Individual scenes for preview/iteration */}
      <Folder name="Scenes">
        <Composition
          id="Scene1-TimeSavings"
          component={Scene1_TimeSavings}
          durationInFrames={150}
          fps={FPS}
          width={W}
          height={H}
        />
        <Composition
          id="Scene2-VCSReveal"
          component={Scene2_VCSReveal}
          durationInFrames={90}
          fps={FPS}
          width={W}
          height={H}
        />
        <Composition
          id="Scene3-FrustrationEliminated"
          component={Scene3_FrustrationEliminated}
          durationInFrames={120}
          fps={FPS}
          width={W}
          height={H}
        />
        <Composition
          id="Scene4-SpeedComparison"
          component={Scene4_SpeedComparison}
          durationInFrames={210}
          fps={FPS}
          width={W}
          height={H}
        />
        <Composition
          id="Scene5-ThreePhases"
          component={Scene5_ThreePhases}
          durationInFrames={150}
          fps={FPS}
          width={W}
          height={H}
        />
        <Composition
          id="Scene6-VCSSequential"
          component={Scene6_VCSSequential}
          durationInFrames={120}
          fps={FPS}
          width={W}
          height={H}
        />
        <Composition
          id="Scene7-SPhaseEmphasis"
          component={Scene7_SPhaseEmphasis}
          durationInFrames={240}
          fps={FPS}
          width={W}
          height={H}
        />
        <Composition
          id="Scene8-RetentionCTA"
          component={Scene8_RetentionCTA}
          durationInFrames={90}
          fps={FPS}
          width={W}
          height={H}
        />
      </Folder>
    </>
  );
};
