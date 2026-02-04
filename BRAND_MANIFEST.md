# Automation Hackers Brand Manifest

## Purpose
This document defines the brand guidelines, design system, and content standards for creating Automation Hackers resources including guidebooks, PDFs, documentation, and educational materials.

---

## Brand Identity

### Mission
Help people learn automation the right way - through active building, not passive consumption. Stop copy-pasting, start learning.

### Voice & Tone
- **Conversational and direct** - Talk like one person to another
- **No curse words** - Keep it professional and accessible
- **5th grade reading level** - Simple, clear, accessible language
- **Honest and challenging** - Push people to do the work, don't coddle
- **Casual but authoritative** - You know what you're talking about but you're not lecturing

### Brand Values
1. **Active learning over passive consumption**
2. **Building from scratch over copy-pasting**
3. **Real problems over hypothetical tutorials**
4. **Discomfort is where learning happens**
5. **Simplicity and clarity over complexity**

---

## Visual Design System

### Brand Colors

**Primary Palette:**
- **Accent Yellow:** `#facc15` - Used for highlights, borders, CTAs, key elements
- **Black:** `#000` - Headers, dark backgrounds, code blocks
- **White:** `#ffffff` - Main page backgrounds, light text on dark

**Secondary Palette:**
- **Text Black:** `#1a1a1a` - Body text on white backgrounds
- **Light Gray Text:** `#e2e8f0` - Text on dark backgrounds
- **Gray Text (Emphasis):** `#4b5563` - Italics, secondary text

**Semantic Colors:**
- **Warning/Error:** `#ef4444` (red)
- **Success:** `#22c55e` (green)

### Typography

**Font Family:**
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
```

**Type Scale:**
- **H1 (Section Headers):** 38px, weight 900, black, yellow left border (6px)
- **H2 (Subsections):** 30px, weight 700, black
- **H3 (Topics):** 24px, weight 600, black
- **Body Text:** 16px, weight 400, line-height 1.8
- **Code/Examples:** 15px, monospace

**Font Weights:**
- 300: Light (subtitles)
- 400: Regular (body text)
- 600: Semibold (H3)
- 700: Bold (H2, strong emphasis)
- 900: Black (H1, logo text)

### Layout & Spacing

**Page Structure:**
- **Max width:** 800px
- **Page padding:** 60px 40px
- **Section spacing:** 50px between major sections
- **Paragraph spacing:** 16px vertical margin
- **List spacing:** 10px between items

**Container Padding:**
- Callout boxes: 25px 30px
- Exercise boxes: 20px 30px (title), 25px 30px (content)
- Code examples: 25px 30px

### Glassmorphism Design

**Core Properties:**
```css
backdrop-filter: blur(30px);
background: rgba(color, opacity); /* Semi-transparent */
border: 1px solid rgba(color, 0.2-0.4); /* Low opacity borders */
border-radius: 12-16px;
box-shadow: 0 8px-12px 32px-48px rgba(0, 0, 0, 0.06-0.1);
```

**Application:**
- Light glassmorphic boxes on white backgrounds
- Transparent backgrounds with blur effect
- Subtle borders and shadows for depth
- Never fully opaque - always some transparency

### Component Styles

#### Callout Boxes (Yellow Accent)
```css
background: rgba(250, 204, 21, 0.08);
backdrop-filter: blur(30px);
border: 1px solid rgba(250, 204, 21, 0.2);
border-left: 4px solid #facc15;
border-radius: 12px;
box-shadow: 0 8px 32px rgba(250, 204, 21, 0.1);
```

#### Dark Callout Boxes
```css
background: rgba(0, 0, 0, 0.95);
backdrop-filter: blur(30px);
border: 1px solid rgba(250, 204, 21, 0.3);
border-left: 4px solid #facc15;
color: white;
border-radius: 12px;
box-shadow: 0 12px 48px rgba(0, 0, 0, 0.3);
```
**Important:** All text (including `<strong>`) must be light colored: `rgba(255, 255, 255, 0.9)`

#### Warning Boxes
```css
background: rgba(239, 68, 68, 0.08);
backdrop-filter: blur(30px);
border: 1px solid rgba(239, 68, 68, 0.2);
border-left: 4px solid #ef4444;
```

#### Success Boxes
```css
background: rgba(34, 197, 94, 0.08);
backdrop-filter: blur(30px);
border: 1px solid rgba(34, 197, 94, 0.2);
border-left: 4px solid #22c55e;
```

#### Exercise Boxes
```css
/* Container */
background: rgba(248, 250, 252, 0.9);
backdrop-filter: blur(30px);
border: 2px solid rgba(226, 232, 240, 0.6);
border-radius: 16px;
box-shadow: 0 12px 48px rgba(0, 0, 0, 0.08);

/* Title Bar */
background: #facc15;
color: #000;
font-size: 22px;
font-weight: 700;
padding: 20px 30px;
```

**Step Numbers:**
- Yellow circle badges (#facc15)
- Black text, weight 900
- 36px diameter
- NO box-shadow (renders as yellow box in PDF)

#### Code/Example Blocks
```css
background: #000; /* Pure black, not blue-gray */
backdrop-filter: blur(30px);
border: 1px solid rgba(255, 255, 255, 0.1);
padding: 25px 30px;
border-radius: 12px;
box-shadow: 0 12px 48px rgba(0, 0, 0, 0.2);
font-family: 'Courier New', monospace;
```

**Text Colors in Code Blocks:**
- Title: `#facc15` (yellow)
- Body text: `#e2e8f0` (light gray)
- Strong/bold: `#e2e8f0` (must be light, not black)

### Logo Usage

**Primary Logo:**
- **File:** `whitelogo.png` (white text, transparent background)
- **Width:** 280px
- **Display:** Natural shape, no forced circles
- **Effect:** Subtle drop shadow only
  ```css
  filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.15));
  ```

**Logo Placement:**
- Cover page header (centered)
- Footer header (centered)
- Black backgrounds only (for white logo visibility)

**Logo Don'ts:**
- ❌ No yellow glow/blur effects
- ❌ No circular backgrounds
- ❌ No distortion or stretching
- ❌ Don't use on white backgrounds (logo is white)

### Header Design

**Structure:**
```css
background: #000;
color: white;
padding: 60px 40px;
position: relative;
overflow: hidden;
```

**Ambient Gradient Effect:**
```css
/* Behind content */
background: radial-gradient(circle at 50% 50%, rgba(250, 204, 21, 0.15), transparent 70%);
filter: blur(120px);
```
*Note: Keep gradient subtle (0.15 opacity) to avoid yellow box artifacts in PDF*

**Title:**
- Color: `#facc15`
- Size: 52px, weight 900
- No text shadow (causes yellow glow in PDF export)

**Subtitle:**
- Color: `rgba(255, 255, 255, 0.9)`
- Size: 26px, weight 300

### Links

**Style:**
```css
color: #000;
background: linear-gradient(to bottom, transparent 50%, #facc15 50%);
background-size: 100% 200%;
background-position: 0% 0%;
text-decoration: none;
font-weight: 600;
transition: background-position 0.3s ease;
padding: 2px 4px;
```

**Hover:**
```css
background-position: 0% 100%; /* Yellow highlight */
```

### Shadows & Depth

**Philosophy:** Subtle shadows for depth, never heavy or distracting

**Shadow Scale:**
- **Light depth:** `0 8px 32px rgba(0, 0, 0, 0.06-0.08)`
- **Medium depth:** `0 12px 48px rgba(0, 0, 0, 0.08-0.1)`
- **Heavy depth:** `0 12px 48px rgba(0, 0, 0, 0.2-0.3)` (dark elements only)
- **Logo/images:** `drop-shadow(0 10px 30px rgba(0, 0, 0, 0.15))`

**IMPORTANT PDF Export Note:**
- DO NOT use `box-shadow` on numbered circles or small elements (renders as yellow boxes in PDF)
- DO NOT use `text-shadow` on titles (renders as yellow glow in PDF)
- Keep shadows only on larger container elements where they render properly

---

## Content Guidelines

### Writing Principles

1. **Conversational, not formal**
   - ✅ "You're gonna get stuck. A lot."
   - ❌ "Users will encounter difficulties frequently."

2. **Direct and honest**
   - ✅ "This is gonna sound weird, but getting stuck is the goal."
   - ❌ "It may seem counterintuitive, however..."

3. **Active voice**
   - ✅ "Build it yourself."
   - ❌ "It should be built by you."

4. **Short sentences and paragraphs**
   - Mix short punches (1-5 words) with medium flows (6-15 words)
   - Break up long explanations
   - Use fragments intentionally

5. **No curse words**
   - ❌ "hell", "damn", "crap", "shit", etc.
   - ✅ Use alternatives: "incredibly", "really", "the trap", etc.

### Content Structure

**Handbook Format:**
1. Cover page (logo, title, subtitle, dark background)
2. Table of contents (glassmorphic box)
3. Sections with clear H1 headers
4. Subsections with H2/H3 hierarchy
5. Callout boxes for emphasis
6. Exercise boxes for hands-on practice
7. Code examples for technical details
8. Conclusion with next steps
9. Footer with links (glassmorphic box)
10. Footer logo (dark background)

**Section Length:**
- Target: 3-5 pages per major section
- Break long sections with subheadings
- Use callouts every 2-3 paragraphs to maintain visual interest

### Exercise Design

**Structure:**
1. Yellow title bar with exercise name/number
2. Brief introduction paragraph
3. Numbered steps (yellow circle badges)
4. Optional sub-bullets within steps
5. Strong closing statement or challenge

**Tone:**
- Instructional but encouraging
- Action-oriented ("Do this", not "You could try")
- End with motivation or connection to learning goal

### Example Blocks

**When to Use:**
- Technical implementations
- Code snippets
- Step-by-step breakdowns
- "Before/After" comparisons

**Format:**
- Yellow title describing what the example shows
- Light text on black background
- Keep concise (5-10 lines max)
- Use `<strong>` for emphasis (must be light colored)

---

## Technical Specifications

### File Formats

**Deliverables:**
- **HTML:** Primary format for browser/PDF conversion
- **PDF:** Print to PDF from HTML (Cmd/Ctrl + P)
- **PNG:** Logo files (transparent background)

### HTML Best Practices

**Structure:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>[Title] | Automation Hackers</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&display=swap');
        /* Styles here */
    </style>
</head>
<body>
    <!-- Content -->
</body>
</html>
```

**Page Breaks:**
```html
<div class="page">
    <!-- Page content -->
</div>
<div class="page-break"></div>
```

**Print Styles:**
```css
/* Preserve background colors when printing/saving as PDF */
body,
.page,
.header,
.header::before,
.callout,
.callout-dark,
.warning,
.success,
.exercise,
.exercise-title,
.exercise-steps li::before,
.example,
.toc,
.footer-links,
a {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
}

/* Prevent elements from splitting across pages */
.callout,
.callout-dark,
.warning,
.success,
.exercise,
.example,
.toc,
.footer-links {
    page-break-inside: avoid;
    break-inside: avoid;
}

/* Keep headings with their content */
h1, h2, h3 {
    page-break-after: avoid;
    break-after: avoid;
}

@media print {
    .page { padding: 40px 30px; }
    .page-break { page-break-after: always; }
    a { color: #000; text-decoration: underline; }
}
```

### Responsive Considerations

**Fixed Width Approach:**
- 800px max-width for readability
- Center content
- Optimized for PDF export at standard page size

### Accessibility

**Text Contrast:**
- Black text on white: WCAG AAA compliant
- Light text on black: WCAG AAA compliant
- Avoid low-contrast combinations

**Font Sizes:**
- Minimum body text: 16px
- Minimum labels: 15px
- Headings: 24px+ for hierarchy

---

## Content Types & Templates

### Guidebook/Handbook

**Use for:**
- Comprehensive educational resources
- Step-by-step learning paths
- Reference documentation

**Structure:**
- Cover page with logo and title
- Table of contents
- 5-7 major sections
- Exercises throughout
- Conclusion with next steps
- Footer with links

### One-Pager

**Use for:**
- Quick reference guides
- Checklists
- Process summaries

**Structure:**
- Single page layout
- Concise bullets
- Visual hierarchy with callout boxes
- Logo in header

### Worksheet/Exercise

**Use for:**
- Hands-on practice
- Skill application
- Self-assessment

**Structure:**
- Exercise boxes with numbered steps
- Clear success criteria
- Space for notes/responses

---

## Quality Checklist

Before publishing any resource, verify:

### Design
- [ ] Brand colors used correctly (#facc15, #000, #fff)
- [ ] Inter font loaded and applied
- [ ] Logo displays correctly (white on black)
- [ ] Glassmorphism applied to boxes
- [ ] Shadows subtle and appropriate
- [ ] No yellow glow on logo
- [ ] Code blocks have black background
- [ ] All text readable (light text on dark backgrounds)
- [ ] No box-shadow on numbered circles or small elements
- [ ] No text-shadow on titles (causes PDF artifacts)

### Content
- [ ] 5th grade reading level maintained
- [ ] No curse words present
- [ ] Conversational tone consistent
- [ ] Short sentences and paragraphs
- [ ] Active voice used throughout
- [ ] Examples are clear and specific
- [ ] Exercises are actionable

### Technical
- [ ] HTML validates
- [ ] Prints to PDF correctly
- [ ] Background colors preserved in PDF export (print-color-adjust: exact)
- [ ] Elements don't split across pages (page-break-inside: avoid)
- [ ] Headings stay with their content (page-break-after: avoid)
- [ ] Page breaks work properly
- [ ] Links functional
- [ ] Images load correctly
- [ ] Responsive on different screens

### Brand
- [ ] Voice authentic to Automation Hackers
- [ ] Challenges readers appropriately
- [ ] Emphasizes active learning
- [ ] No fluff or unnecessary content
- [ ] Clear value proposition
- [ ] Proper attribution (logo, links)

---

## Asset Library

### Required Files

**Logo:**
- `whitelogo.png` - White text, transparent background (primary)
- Width: 280px recommended
- Always place on black backgrounds

**Colors (CSS Variables):**
```css
:root {
    --accent-yellow: #facc15;
    --black: #000;
    --white: #ffffff;
    --text-black: #1a1a1a;
    --text-light: #e2e8f0;
    --text-gray: #4b5563;
    --red: #ef4444;
    --green: #22c55e;
}
```

### Links

**Official Resources:**
- YouTube: https://www.youtube.com/@AutomationHackers
- Website: https://www.automationhackers.net

---

## Common Patterns

### Section Opening
```html
<div class="page">
    <h1>Section Title</h1>
    <h2>Descriptive Subtitle</h2>

    <p>Opening paragraph - hook the reader.</p>

    <h3>First Topic</h3>
    <p>Content...</p>
</div>
```

### Callout Pattern
```html
<div class="callout">
    <p><strong>Key Point:</strong></p>
    <p>Supporting explanation...</p>
</div>
```

### Exercise Pattern
```html
<div class="exercise">
    <div class="exercise-title">Exercise 1: Title</div>
    <p>Brief introduction to the exercise.</p>
    <ol class="exercise-steps">
        <li>First step description</li>
        <li>Second step description</li>
        <li>Third step description</li>
    </ol>
    <p><strong>Key takeaway or challenge.</strong></p>
</div>
```

### Example Pattern
```html
<div class="example">
    <div class="example-title">Example: Context</div>
    <p><strong>Label:</strong> Description</p>
    <p><strong>Label:</strong> Description</p>
</div>
```

---

## Version History

**v1.2 - January 13, 2026**
- Fixed PDF export yellow box artifacts
- Removed box-shadow from numbered circles (was rendering as yellow boxes)
- Removed text-shadow from title (was rendering as yellow glow)
- Reduced header gradient opacity from 0.3 to 0.15
- Reduced TOC border thickness from 3px to 2px

**v1.1 - January 13, 2026**
- Added PDF export optimization guidelines
- Added print-color-adjust properties to preserve backgrounds
- Added page-break-inside: avoid to prevent element splitting
- Added page-break-after: avoid for headings
- Updated quality checklist with PDF-specific items

**v1.0 - January 2026**
- Initial brand manifest created
- Based on n8n Workflow Guidebook design
- Established glassmorphism design system
- Defined voice and tone guidelines
- Created comprehensive component library

---

## Usage Notes

**This manifest should be referenced when:**
- Creating new educational resources
- Designing templates or worksheets
- Writing content for Automation Hackers
- Ensuring brand consistency
- Onboarding team members or contractors

**Updates to this manifest:**
- Document all changes with dates
- Maintain version history
- Ensure all existing resources comply
- Update asset library as needed

---

**Maintained by:** Automation Hackers
**Last Updated:** January 13, 2026
**Status:** Active