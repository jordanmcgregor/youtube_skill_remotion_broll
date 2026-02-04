import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import { Scene1_TimeSavings } from "./components/ExampleScene1_TimeSavings";
import { Scene2_VCSReveal } from "./components/ExampleScene2_VCSReveal";
import { Scene3_FrustrationEliminated } from "./components/ExampleScene3_FrustrationEliminated";
import { Scene4_SpeedComparison } from "./components/ExampleScene4_SpeedComparison";
import { Scene5_ThreePhases } from "./components/ExampleScene5_ThreePhases";
import { Scene6_VCSSequential } from "./components/ExampleScene6_VCSSequential";
import { Scene7_SPhaseEmphasis } from "./components/ExampleScene7_SPhaseEmphasis";
import { Scene8_RetentionCTA } from "./components/ExampleScene8_RetentionCTA";

/**
 * Timeline mapped to narration (SRT timestamps at 30fps):
 *
 * 0:00-0:05  "Claude builds workflows in minutes instead of hours"
 *            -> Scene 1: Time savings bar chart
 *
 * 0:05-0:08  "Very specific setup I call the VCS setup"
 *            -> Scene 2: VCS reveal
 *
 * 0:08-0:12  "I promise you will avoid a lot of frustration"
 *            -> Scene 3: Frustration eliminated
 *
 * 0:12-0:19  "I tried other ways... slower than building from scratch"
 *            -> Scene 4: Speed comparison chart
 *
 * 0:19-0:24  "Three phases... VCS process in exact order"
 *            -> Scene 5: Three phase overview
 *
 * 0:24-0:28  "First V, then C, finally S"
 *            -> Scene 6: Sequential VCS reveal
 *
 * 0:28-0:36  "Each phase necessary... without S completely worthless"
 *            -> Scene 7: S phase emphasis
 *
 * 0:36-0:39  "Stick around for all of it. Let's get to phase one."
 *            -> Scene 8: Retention CTA
 */

const FPS = 30;
const TRANSITION_FRAMES = 12;

export const BrollIntro: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <TransitionSeries>
        {/* Scene 1: 0:00-0:05 = 150 frames */}
        <TransitionSeries.Sequence durationInFrames={5 * FPS}>
          <Scene1_TimeSavings />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 2: 0:05-0:08 = 90 frames */}
        <TransitionSeries.Sequence durationInFrames={3 * FPS}>
          <Scene2_VCSReveal />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 3: 0:08-0:12 = 120 frames */}
        <TransitionSeries.Sequence durationInFrames={4 * FPS}>
          <Scene3_FrustrationEliminated />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 4: 0:12-0:19 = 210 frames */}
        <TransitionSeries.Sequence durationInFrames={7 * FPS}>
          <Scene4_SpeedComparison />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 5: 0:19-0:24 = 150 frames */}
        <TransitionSeries.Sequence durationInFrames={5 * FPS}>
          <Scene5_ThreePhases />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 6: 0:24-0:28 = 120 frames */}
        <TransitionSeries.Sequence durationInFrames={4 * FPS}>
          <Scene6_VCSSequential />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 7: 0:28-0:36 = 240 frames */}
        <TransitionSeries.Sequence durationInFrames={8 * FPS}>
          <Scene7_SPhaseEmphasis />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 8: 0:36-0:39 = 90 frames */}
        <TransitionSeries.Sequence durationInFrames={3 * FPS}>
          <Scene8_RetentionCTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
