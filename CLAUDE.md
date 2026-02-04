# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

A Remotion B-roll template for the Automation Hackers brand. Clone this template for each new YouTube video to produce animated motion graphics B-roll that visually reinforces the video's narration. Videos can be any length — 30 seconds or 20+ minutes.

The `Example*` files are **code references, not content templates**. They demonstrate Remotion APIs and brand components. The motion graphics you create for each video should be completely custom — designed specifically for that video's narration. The examples show the toolkit. What you build is wide open.

For creative direction, visual storytelling, brand rules, Remotion API reference, and design decisions, use the **remotion-broll-designer** skill (`.claude/skills/remotion-broll-designer/`). It is self-contained — covering both WHAT to build (creative direction) and HOW to build it (Remotion technical patterns).

## The Process

### Step 1: Read and parse the SRT file

The user provides an SRT subtitle file (at the repo root, sibling to `broll/`). The SRT contains word-by-word fragments — each entry is 1-3 words spanning ~100-500ms.

**1a. Reconstruct full sentences.** Group consecutive fragments by timing to rebuild complete phrases:
```
Fragments:
1) 00:00:00,280 --> 00:00:00,600 "build your"
2) 00:00:00,600 --> 00:00:01,280 "workflow for"
3) 00:00:01,280 --> 00:00:01,740 "you just"

Reconstructed: "build your workflow for you just" (0:00-0:02)
```

**1b. Identify segment boundaries.** Find natural breaks:
- Pause > 0.5 seconds between fragments = likely segment boundary
- Topic shift in content = segment boundary
- Narrator transitions ("now let's...", "moving on to...") = segment boundary

**1c. Note timestamps.** Each segment becomes a candidate for one or more scenes. Record start/end times for frame calculation: `frames = seconds * 30`.

### Step 2: Build brollplan.md together

Create `brollplan.md` at the repo root **collaboratively with the user**. Do not write this alone. Each entry describes what the viewer should SEE — visual descriptions, not transcript repeats. Format:

```markdown
### Scene 1: Time Savings [00:00-00:05]
**Narration:** "builds workflows in minutes instead of hours"
**Visual:** Horizontal bar chart comparing build times. Gray bar fills to 4.5h, yellow bar to 0.5h. Badge: "9x Faster".
**Type:** Statistic / Comparison
**Duration:** 150 frames (5s)
```

See `example_brollplan.md` for a complete reference showing all 8 example scenes with visual descriptions, technique tracking, and motif documentation.

### Step 3: Create your main composition

Before building scenes, create a new composition file for this video:

1. Copy `src/ExampleBrollIntro.tsx` to a new file (e.g., `src/MyVideoIntro.tsx`)
2. Rename the export: `export const MyVideoIntro: React.FC = () => ...`
3. Clear the example scene imports and TransitionSeries entries
4. Update the timeline comment with YOUR narration timestamps
5. In `Root.tsx`, import your new composition and add it as a `<Composition>`:
   ```tsx
   import { MyVideoIntro } from "./MyVideoIntro";
   // ...
   <Composition
     id="MyVideoIntro"
     component={MyVideoIntro}
     durationInFrames={TOTAL_DURATION}
     fps={FPS}
     width={W}
     height={H}
   />
   ```

Keep `ExampleBrollIntro.tsx` unchanged — it's a code reference for future videos.

### Step 4: Build scene components

Create scene components in `broll/src/components/` named `Scene[N]_[DescriptiveName].tsx`. Scene count is unlimited — match the video length.

**After creating each scene:**

1. Import it in your main composition file
2. Add it to the `TransitionSeries` with the correct `durationInFrames`
3. Add a `TransitionSeries.Transition` between it and the adjacent scene
4. Register it in `Root.tsx` in the Scenes folder for isolated preview:
   ```tsx
   <Composition
     id="Scene1-MyScene"
     component={Scene1_MyScene}
     durationInFrames={150}
     fps={FPS}
     width={W}
     height={H}
   />
   ```
5. Update `Root.tsx` to import your new main composition and update `TOTAL_DURATION`

Scenes must be registered in BOTH places: main composition (for final render) and Scenes folder (for isolated preview in Studio).

### Step 5: Add audio

Place the audio file in `broll/public/` (e.g., `audio.mp3`). In your main composition, use `<Audio>` from `remotion` and `staticFile()` to reference it:

```tsx
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries } from "@remotion/transitions";

export const MyVideoIntro: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile("audio.mp3")} />
      <TransitionSeries>
        {/* Scenes */}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
```

Audio sync is manual — use scene `durationInFrames` and animation delays to align visuals with speech. Scrub in Remotion Studio to verify timing.

### Step 6: Iterate

User reviews in Remotion Studio (`npm start`). Revise individual scenes as needed.

## Commands

Run from `broll/`:

```bash
npm start                                        # Open Remotion Studio (interactive preview)
npx remotion render <CompositionId>              # Render your composition
npx remotion render <CompositionId> out/video.mp4  # Render to specific output path
```

The `<CompositionId>` is the `id` prop from your `<Composition>` in Root.tsx (e.g., `MyVideoIntro`). The example composition ID is `BrollIntro`.

## Project Structure

```
Remotion/
├── CLAUDE.md
├── BRAND_MANIFEST.md                  # Full brand guidelines
├── example_brollplan.md               # Example broll plan (reference)
├── example_audio.srt                  # Example SRT input (reference)
├── brollplan.md                       # Created per-project (Step 2)
├── .gitignore
├── .claude/skills/
│   └── remotion-broll-designer/       # Complete skill (creative + technical)
│       ├── SKILL.md                   # Entry point — lists all rule files by phase
│       └── rules/
│           ├── storytelling-principles.md
│           ├── narration-to-visual-mapping.md
│           ├── visual-vocabulary.md
│           ├── brand-guidelines.md
│           ├── scene-component-patterns.md
│           ├── pacing-and-timing.md
│           ├── long-form-strategy.md
│           ├── mistakes-to-avoid.md
│           └── remotion/              # Remotion API reference (34 files)
│               ├── animations.md, audio.md, transitions.md, ...
│               └── assets/            # Code examples
└── broll/
    ├── package.json
    ├── tsconfig.json
    └── src/
        ├── index.ts                   # Remotion entry point
        ├── Root.tsx                    # Composition registry
        ├── loadFonts.ts               # Inter font loading (imported by Root.tsx)
        ├── theme.ts                   # BRAND colors, fonts, VIDEO config
        ├── ExampleBrollIntro.tsx       # Example main sequence (reference)
        └── components/
            ├── Background.tsx          # Reusable: black bg + yellow glow + grid
            ├── GlassCard.tsx           # Reusable: glassmorphic card container
            └── ExampleScene*.tsx       # Example scene components (reference)
```

## Video Config

1920x1080 at 30fps. Defined in `theme.ts` as `VIDEO`. Use `useVideoConfig()` for fps — never hardcode 30.

## Dependencies

| Package | Purpose |
|---------|---------|
| `remotion` | Core video rendering (pinned 4.0.417) |
| `@remotion/cli` | Studio and render commands |
| `@remotion/transitions` | TransitionSeries, fade, slide |
| `@remotion/google-fonts` | Inter font loading (ensures correct rendering) |
| `react-icons` | Feather icons (`react-icons/fi`) |

Install additional packages from `broll/` as needed:
```bash
npm install @remotion/motion-blur
npm install @remotion/lottie
npm install @remotion/three
```

## Critical Remotion Rules

These apply to ALL code — violating them causes rendering failures:

1. **All animations MUST use `useCurrentFrame()`** — CSS transitions and CSS animations are FORBIDDEN
2. **Write durations in seconds, multiply by `fps`** from `useVideoConfig()` — never hardcode frame counts
3. **Use `staticFile()` for local assets** in the `public/` directory
4. **TransitionSeries transitions shorten total duration** — account for overlap when calculating composition length
