---
name: Veritas Design System
colors:
  surface: '#faf8ff'
  surface-dim: '#d8d9e6'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#ecedfa'
  surface-container-high: '#e7e7f4'
  surface-container-highest: '#e1e1ee'
  on-surface: '#191b24'
  on-surface-variant: '#424656'
  inverse-surface: '#2e303a'
  inverse-on-surface: '#eff0fd'
  outline: '#737687'
  outline-variant: '#c2c6d8'
  surface-tint: '#0053db'
  primary: '#004dcd'
  on-primary: '#ffffff'
  primary-container: '#0b63ff'
  on-primary-container: '#f5f4ff'
  inverse-primary: '#b4c5ff'
  secondary: '#006b5c'
  on-secondary: '#ffffff'
  secondary-container: '#65fade'
  on-secondary-container: '#007262'
  tertiary: '#a03100'
  on-tertiary: '#ffffff'
  tertiary-container: '#ca4000'
  on-tertiary-container: '#fff3ef'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#65fade'
  secondary-fixed-dim: '#41ddc2'
  on-secondary-fixed: '#00201b'
  on-secondary-fixed-variant: '#005045'
  tertiary-fixed: '#ffdbd0'
  tertiary-fixed-dim: '#ffb59d'
  on-tertiary-fixed: '#390c00'
  on-tertiary-fixed-variant: '#832600'
  background: '#faf8ff'
  on-background: '#191b24'
  surface-variant: '#e1e1ee'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  display-md:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '800'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '800'
    lineHeight: 36px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  gutter: 24px
  margin: 24px
---

## Brand & Style
The design system is engineered for a news analysis and verification platform where trust, clarity, and authority are paramount. The brand personality is **Professional, Systematic, and Impartial**. It aims to evoke an emotional response of security and confidence, positioning the platform as a definitive source of truth in a chaotic information landscape.

The design style is a blend of **Modern Corporate** and **Editorial Minimalism**. It utilizes a structured grid, generous white space, and a refined color palette to ensure the user can focus on complex data analysis without cognitive overload. Visual interest is maintained through subtle geometric patterns that suggest data structures and duotone illustrations that feel more like technical diagrams than decorative art.

## Colors
The palette is dominated by "Truth Blue" (#0B63FF), a high-vibrancy primary that signifies technology and reliability. The teal accent provides a modern, energetic counterpoint used for secondary actions and data highlights. 

A strictly defined neutral scale anchors the interface: **Neutral-900** is used for primary text and titles to ensure maximum contrast, while **Neutral-700** handles secondary information and icons. The status colors (Warning, Danger, Success) are purposefully high-saturation to ensure critical verification signals are immediately recognizable against the clean, light background.

## Typography
This design system relies exclusively on **Inter** to maintain a systematic and utilitarian feel. The hierarchy is highly structured: titles use heavy 800 weights with tight letter spacing for an impactful, editorial "headline" appearance. 

Body text is optimized for readability with a 1.5x line-height ratio. Use `body-lg` for primary article content and `body-md` for interface labels, metadata, and sidebar content. Captions are slightly weighted (500) to ensure legibility despite their small scale.

## Layout & Spacing
The layout follows an **8px linear scale**, ensuring mathematical harmony across all components. A **12-column fluid grid** is used within a 1200px max-width container for desktop. 

- **Desktop (1200px+):** 12 columns, 24px gutters, 24px side margins.
- **Tablet (768px - 1199px):** 8 columns, 16px gutters, 16px side margins.
- **Mobile (<767px):** 4 columns, 16px gutters, 16px side margins.

Content should align to the grid, but internal component padding should strictly follow the 8px increments (e.g., card padding is always 24px or 32px).

## Elevation & Depth
This design system uses **Tonal Layers** and **Ambient Shadows** to create a sense of organized depth. 

- **Level 0 (Background):** #F7FAFC — The canvas.
- **Level 1 (Surface/Cards):** #FFFFFF — Main content containers. They use a soft, diffused shadow: `0 6px 20px rgba(2, 17, 36, 0.08)`.
- **Level 2 (Dropdowns/Modals):** #FFFFFF — Floating elements. Use a more pronounced shadow to indicate closer proximity to the user: `0 12px 32px rgba(2, 17, 36, 0.12)`.

Borders are used sparingly, primarily as low-contrast dividers (#E2E8F0) to separate logical sections within the same elevation level.

## Shapes
The shape language is controlled and modern. A standard radius of **10px** is applied to all primary containers, buttons, and input fields. This specific radius strikes a balance between the clinical feel of sharp corners and the overly casual nature of fully rounded pill shapes.

- **Small elements (Tags, Checkboxes):** 4px radius.
- **Standard elements (Buttons, Inputs, Cards):** 10px radius.
- **Special elements (Verification badges):** Circular/Pill-shaped to distinguish them as unique status indicators.

## Components
- **Buttons:** Primary buttons use a solid #0B63FF fill with white text. Secondary buttons use a subtle #0B63FF stroke or a light blue ghost background. All button states feature a 150ms transition.
- **Verification Cards:** The centerpiece of the UI. Cards must include a clear status header (Success/Warning/Danger) using a 4px left-border accent in the corresponding status color.
- **Inputs:** Fields use a 10px radius, a 1px border (#CBD5E0), and a 150ms focus transition that changes the border color to #0B63FF with a soft outer glow.
- **Chips/Tags:** Used for "Fact Categories" or "Source Rating." These should be low-height (24-28px) with a semi-transparent background of the primary or status color.
- **Icons:** Use minimalist stroke icons (2px stroke weight). Icons should always be paired with text in critical navigation or action areas to ensure accessibility and clarity.
- **Micro-animations:** All hover and active states must use a 150ms ease-in-out transition. This includes scale transforms (98% on click) for buttons and subtle Y-axis lifts (4px) for cards on hover.