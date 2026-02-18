# Text-to-Speech Generator - UI Design

## Design Philosophy
- **Text-first**: The textarea is the hero of the interface
- **Minimal distractions**: Clean, spacious layout
- **Clear hierarchy**: Important actions are obvious
- **Professional simplicity**: Looks polished without complexity

---

## Desktop Layout (1200px+)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│                        🔊  Text-to-Speech Generator                          │
│                                                                              │
│                    Transform your words into natural speech                  │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                                                                        │ │
│  │  Paste or type your text here...                                      │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│  0 / 4000 characters                                                         │
│                                                                              │
│                      ┌──────────────────────────┐                            │
│                      │   Generate Speech  🎤    │                            │
│                      └──────────────────────────┘                            │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


                            Made with OpenAI TTS API
```

---

## Loading State

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│                        🔊  Text-to-Speech Generator                          │
│                                                                              │
│                    Transform your words into natural speech                  │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                                                                        │ │
│  │  The quick brown fox jumps over the lazy dog. This is a test of the   │ │
│  │  text-to-speech system using OpenAI's advanced voice synthesis...     │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                            [DISABLED]                                  │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│  142 / 4000 characters                                                       │
│                                                                              │
│                              ⟳  Generating...                                │
│                         Your audio will download shortly                     │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


                            Made with OpenAI TTS API
```

---

## Success State

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│                        🔊  Text-to-Speech Generator                          │
│                                                                              │
│                    Transform your words into natural speech                  │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                                                                        │ │
│  │  The quick brown fox jumps over the lazy dog. This is a test of the   │ │
│  │  text-to-speech system using OpenAI's advanced voice synthesis...     │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│  142 / 4000 characters                                                       │
│                                                                              │
│                      ┌──────────────────────────┐                            │
│                      │   Generate Speech  🎤    │                            │
│                      └──────────────────────────┘                            │
│                                                                              │
│                    ✓  Success! Your audio is downloading...                  │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


                            Made with OpenAI TTS API
```

---

## Error State

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│                        🔊  Text-to-Speech Generator                          │
│                                                                              │
│                    Transform your words into natural speech                  │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                                                                        │ │
│  │  Paste or type your text here...                                      │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  │                                                                        │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│  0 / 4000 characters                                                         │
│                                                                              │
│                      ┌──────────────────────────┐                            │
│                      │   Generate Speech  🎤    │                            │
│                      └──────────────────────────┘                            │
│                                                                              │
│                 ✗  Something went wrong. Please try again.                   │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


                            Made with OpenAI TTS API
```

---

## Mobile Layout (< 768px)

```
┌─────────────────────────────────┐
│                                 │
│   🔊  Text-to-Speech Generator  │
│                                 │
│  Transform your words into      │
│  natural speech                 │
│                                 │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│                                 │
│ ┌─────────────────────────────┐ │
│ │                             │ │
│ │ Paste or type your text     │ │
│ │ here...                     │ │
│ │                             │ │
│ │                             │ │
│ │                             │ │
│ │                             │ │
│ │                             │ │
│ │                             │ │
│ │                             │ │
│ │                             │ │
│ └─────────────────────────────┘ │
│                                 │
│ 0 / 4000 characters             │
│                                 │
│ ┌─────────────────────────────┐ │
│ │  Generate Speech  🎤        │ │
│ └─────────────────────────────┘ │
│                                 │
└─────────────────────────────────┘

     Made with OpenAI TTS API
```

---

## Component Specifications

### 1. Header Section
```
Element: Header Container
├── Icon: 🔊 (speaker emoji)
├── Title: "Text-to-Speech Generator"
└── Subtitle: "Transform your words into natural speech"

Styling:
- Background: Light gradient or solid color
- Text: Center-aligned
- Padding: 40px vertical
- Title: 32px, bold
- Subtitle: 16px, regular, muted color
```

### 2. Text Input Area
```
Element: Textarea
├── Placeholder: "Paste or type your text here..."
├── Min height: 300px
├── Max characters: 4000
└── Auto-resize: Optional

Styling:
- Border: 2px solid light gray
- Border-radius: 8px
- Padding: 20px
- Font: 16px, line-height 1.6
- Focus: Blue border highlight
- Resize: Vertical only

States:
- Default: Light background
- Focus: Slight shadow, blue border
- Disabled: Gray background, no pointer
```

### 3. Character Counter
```
Element: Text Display
├── Format: "X / 4000 characters"
└── Position: Below textarea, left-aligned

Styling:
- Font: 14px
- Color: Gray (default), Red (>4000)
- Margin: 8px top
```

### 4. Generate Button
```
Element: Primary Button
├── Text: "Generate Speech"
├── Icon: 🎤 (microphone emoji)
└── Action: Triggers API call

Styling:
- Background: Blue gradient
- Color: White
- Padding: 16px 32px
- Border-radius: 8px
- Font: 16px, bold
- Shadow: Subtle drop shadow
- Cursor: Pointer

States:
- Default: Blue background
- Hover: Darker blue + lift effect
- Loading: Spinner icon, "Generating..."
- Disabled: Gray background, no pointer
```

### 5. Status Messages
```
Element: Status Alert
├── Success: "✓ Success! Your audio is downloading..."
├── Loading: "⟳ Generating... Your audio will download shortly"
└── Error: "✗ Something went wrong. Please try again."

Styling:
- Position: Below button, center-aligned
- Padding: 12px 20px
- Border-radius: 6px
- Font: 14px
- Margin: 16px top

Colors:
- Success: Green background, dark green text
- Loading: Blue background, dark blue text
- Error: Red background, dark red text
```

### 6. Footer
```
Element: Footer Text
└── Text: "Made with OpenAI TTS API"

Styling:
- Position: Bottom center
- Font: 12px
- Color: Light gray
- Margin: 40px top
```

---

## Color Palette

### Primary Colors
```
Background:     #FFFFFF (white)
Primary Blue:   #2563EB (button, accents)
Text Dark:      #1F2937 (headings)
Text Regular:   #374151 (body)
Text Muted:     #6B7280 (subtitle, footer)
```

### Status Colors
```
Success Green:  #10B981 (success messages)
Error Red:      #EF4444 (error messages)
Warning Orange: #F59E0B (warnings)
Info Blue:      #3B82F6 (loading)
```

### UI Elements
```
Border Light:   #E5E7EB (input borders)
Border Focus:   #2563EB (focused inputs)
Background Alt: #F9FAFB (disabled states)
Shadow:         rgba(0, 0, 0, 0.1) (subtle shadows)
```

---

## Spacing System

```
Extra Small:  4px   (tight spacing)
Small:        8px   (compact spacing)
Medium:       16px  (default spacing)
Large:        24px  (section spacing)
Extra Large:  40px  (major sections)
```

---

## Typography

### Font Stack
```
Primary: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
Monospace: "Courier New", monospace (for code/technical text)
```

### Font Sizes
```
Hero Title:     32px (header)
Title:          24px (section headers)
Body:           16px (textarea, body text)
Small:          14px (character counter, labels)
Tiny:           12px (footer)
```

### Font Weights
```
Regular:  400 (body text)
Medium:   500 (labels)
Bold:     700 (titles, buttons)
```

---

## Responsive Breakpoints

```
Mobile:       < 768px   (single column, full width)
Tablet:       768-1024px (slight padding, centered)
Desktop:      > 1024px   (max-width container, centered)
```

---

## Interaction States

### Button Interactions
```
Default → Hover:
  - Background darkens 10%
  - Slight upward transform (2px)
  - Shadow increases

Click:
  - Slight downward transform (1px)
  - Shadow decreases

Loading:
  - Spinner animation
  - Cursor: wait
  - Text changes to "Generating..."

Disabled:
  - Gray background
  - Cursor: not-allowed
  - Opacity: 0.6
```

### Input Interactions
```
Default → Focus:
  - Border color: blue
  - Shadow: 0 0 0 3px rgba(37, 99, 235, 0.1)
  - Outline: none

Typing:
  - Character counter updates in real-time
  - Warning at >3800 chars (approaching limit)
  - Error state at >4000 chars
```

---

## Accessibility Considerations

### ARIA Labels
```
Textarea:      aria-label="Enter text to convert to speech"
Button:        aria-label="Generate speech from text"
Counter:       aria-live="polite" (announces char count to screen readers)
Status:        role="status" aria-live="polite"
```

### Keyboard Navigation
```
Tab Order:
1. Textarea (auto-focus on page load)
2. Generate button
3. (Future: voice selector, player controls)

Shortcuts:
- Enter (Ctrl/Cmd + Enter): Trigger generation
- Esc: Clear textarea
```

### Color Contrast
```
All text meets WCAG AA standards:
- Body text: 4.5:1 contrast ratio minimum
- Large text: 3:1 contrast ratio minimum
- Interactive elements clearly distinguishable
```

---

## Animation Specifications

### Micro-interactions
```
Button Hover:
  transition: all 0.2s ease-in-out
  transform: translateY(-2px)

Loading Spinner:
  animation: spin 1s linear infinite

Success Message:
  animation: fadeIn 0.3s ease-in

Error Shake:
  animation: shake 0.5s ease-in-out
```

---

## Implementation Notes

### CSS Framework Options
1. **Plain CSS** - Full control, lightweight
2. **Tailwind CSS** - Utility-first, rapid development
3. **CSS Modules** - Scoped styles, React-friendly

### Recommended: Tailwind CSS
- Fast prototyping
- Responsive utilities built-in
- Easy theme customization
- No bloat in production

### Key CSS Classes (Tailwind Example)
```css
Container:    max-w-4xl mx-auto px-4 py-8
Textarea:     w-full p-5 border-2 rounded-lg focus:border-blue-500
Button:       bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg
Success:      bg-green-100 text-green-800 p-3 rounded
Error:        bg-red-100 text-red-800 p-3 rounded
```

---

## Design Files Reference

This ASCII design translates to:
- **Desktop width**: 900-1000px content area
- **Mobile width**: Full width with 16px padding
- **Vertical rhythm**: 16px base unit
- **Component spacing**: 24-40px between major sections

Perfect for implementation in React with Tailwind CSS or similar frameworks.
