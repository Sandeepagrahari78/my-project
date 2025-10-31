# Engineering Mathematics Quiz App - Design Guidelines

## Design Approach: Material Design System
**Rationale**: Educational productivity tool requiring clarity, accessibility, and information density. Material Design provides structured patterns for data display, clear feedback mechanisms, and excellent component hierarchy for quiz interfaces.

**Key Principles**:
- Clarity over decoration: Mathematical content must be immediately readable
- Progressive disclosure: Show complexity only when needed
- Instant feedback: Clear visual responses to user actions
- Confident hierarchy: Strong typographic contrast for questions vs answers

---

## Typography System

**Primary Font**: Inter (via Google Fonts CDN)
**Mathematical Content**: KaTeX renders its own optimized math fonts

**Hierarchy**:
- Page Titles: text-4xl font-bold (Topic Selection, Results)
- Question Text: text-2xl font-semibold 
- Mathematical Expressions: KaTeX default sizing (inline with question text)
- Answer Options: text-lg font-medium
- Body/Instructions: text-base font-normal
- Timer/Score: text-xl font-bold (prominent visibility)
- Metadata/Hints: text-sm font-normal

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16**
- Component padding: p-6 to p-8
- Section gaps: gap-6 or gap-8
- Button spacing: px-8 py-3
- Card spacing: p-8

**Container Strategy**:
- Quiz interface: max-w-4xl mx-auto (optimal reading width for math)
- Topic selection: max-w-6xl mx-auto (grid of cards)
- Results: max-w-5xl mx-auto

**Grid Patterns**:
- Topic cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Answer options: Single column stack (critical for math readability)

---

## Component Library

### 1. Topic Selection Screen
**Layout**: 
- Hero section (h-64) with centered title "Engineering Mathematics Quiz" and subtitle
- Grid of 5 topic cards below, each card showing:
  - Topic icon (Material Icons: calculate, functions, trending_up, casino, precision_manufacturing)
  - Topic name (text-xl font-bold)
  - Brief description (text-sm)
  - Question count indicator
  - "Start Quiz" button
- Cards use elevated appearance with subtle shadow (shadow-md hover:shadow-lg)

### 2. Quiz Interface
**Main Layout** (single column, max-w-4xl):

**Header Bar** (sticky top-0, shadow-sm):
- Topic name (left)
- Timer display with icon (center)
- Current score (right)
- All in a flex container with px-8 py-4

**Progress Indicator**:
- Linear progress bar showing questions completed
- "Question X of Y" text centered below

**Question Card** (p-8, shadow-lg, rounded-lg):
- Question number badge (top-left, small)
- Question text with KaTeX rendering
- Generous spacing between question and answers (mt-8)

**Answer Options** (mt-6):
- Radio button style cards (not actual radios - full clickable cards)
- Each option: p-6, rounded-lg, border-2, cursor-pointer
- Stack vertically with gap-4
- Include option label (A, B, C, D) in a badge
- Math content rendered with KaTeX where needed
- Selected state: border accent, background subtle tint
- Correct feedback: green border and background
- Incorrect feedback: red border and background

**Navigation** (mt-8, flex justify-between):
- "Previous" button (if not first question)
- "Next Question" / "Submit Quiz" button (primary)

### 3. Results Summary Screen
**Layout**:
- Celebratory header with final score (h-48, centered)
  - Large score display: "85/100" in text-6xl
  - Performance message based on score
  
- Stats Grid (2 columns on desktop):
  - Total questions answered
  - Correct answers with icon
  - Incorrect answers with icon
  - Time taken
  - Accuracy percentage

- Topic Performance Breakdown:
  - List of topics with individual scores
  - Visual progress bars showing percentage correct
  - Icons for each topic

- Action Buttons (centered):
  - "Retake Quiz" (secondary)
  - "Try Another Topic" (primary)
  - "View Detailed Review" (tertiary/text link)

### 4. Navigation & General

**Top Navigation** (minimal, present on all screens):
- Logo/App name (left)
- Topic breadcrumb during quiz
- Home icon (right) to return to topic selection

**Buttons**:
- Primary: px-8 py-3, font-semibold, rounded-lg, shadow-md
- Secondary: px-8 py-3, font-semibold, rounded-lg, border-2
- Icon buttons: p-3, rounded-full for actions like home

**Icons**: Material Icons via CDN
- timer, school, check_circle, cancel, home, arrow_forward, arrow_back, star, trending_up

---

## Interaction Patterns

### Quiz Flow
1. Answer selection: Immediate visual feedback (border highlight)
2. Submit answer: Brief transition showing correct/incorrect with explanation
3. Next question: Smooth card transition (slide or fade)
4. Timer warning: Pulsing animation when < 60 seconds remain

### Feedback Mechanisms
- Correct answer: Green accent with checkmark icon, brief success message
- Incorrect answer: Red accent with X icon, show correct answer highlighted
- Progress saved indicator (auto-save every answer)

---

## Accessibility Standards

- WCAG 2.1 AA compliant contrast ratios for all text
- Keyboard navigation: Tab through answers, Enter to select, Space to submit
- Focus indicators: 2px offset ring on all interactive elements
- Screen reader labels for all icons and interactive elements
- Mathematical content: KaTeX provides accessible markup
- Timer alerts announced to screen readers

---

## Images

**Hero Section** (Topic Selection Page):
- Large background image (h-64 with gradient overlay): Abstract mathematical visualization (geometric patterns, equations, graphs)
- Image should be subtle - darkened with overlay to ensure text readability
- Centered text content with blurred background buttons (if any)

**Topic Cards**: 
- Optional small icon/illustration for each topic (can use Material Icons instead)
- No decorative images within quiz interface - focus on content clarity

**Results Page**:
- Optional celebratory illustration based on score performance (trophy/medal for high scores)
- Keep minimal to maintain focus on statistics

---

## Responsive Behavior

**Mobile (< 768px)**:
- Topic grid: Single column
- Quiz header: Stack timer/score vertically
- Answer options: Full width cards
- Reduce padding from p-8 to p-4 in cards

**Tablet (768px - 1024px)**:
- Topic grid: 2 columns
- Quiz interface: Maintain max-w-4xl
- Stats grid: 2 columns maintained

**Desktop (> 1024px)**:
- Topic grid: 3 columns
- Full spacing specifications apply
- Optimal reading experience with centered content

---

**Animation Policy**: Minimal and purposeful
- Smooth transitions between questions (300ms)
- Feedback animations (check/X) on answer submission
- Progress bar fills smoothly
- No distracting decorative animations

This design creates a professional, focused educational experience that prioritizes mathematical content clarity while maintaining modern visual standards.