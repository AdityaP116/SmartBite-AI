# Design System Document: The Urban Pulse

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Kinetic Anchor."** 

In the context of smart parking, users are often in motion, transitioning from the high-speed stress of driving to the stillness of arrival. This system is designed to be the "Anchor"—an authoritative, calm, and high-trust interface—while maintaining a "Kinetic" energy that facilitates quick decision-making. 

We break the "generic app" mold by shunning traditional grids in favor of an **Editorial Layout**. This means bold, asymmetric headline placements, generous white space that acts as a functional "pause," and a total elimination of decorative clutter. We aren't just building a utility; we are building a premium concierge service that feels as high-end as the vehicles our users drive.

---

## 2. Colors
Our palette is rooted in deep, authoritative blues and high-visibility greens, ensuring maximum legibility at a glance, even in bright daylight or low-light cabin environments.

### The "No-Line" Rule
To achieve a premium, sophisticated feel, **1px solid borders are strictly prohibited for sectioning.** Boundaries must be defined solely through background color shifts or tonal transitions.
- Use `surface-container-low` (#edf4ff) sections sitting on a `surface` (#f7f9ff) background to imply structure.
- Separation is achieved through mass and tone, not lines.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of fine paper.
- **Base Layer:** `surface` (#f7f9ff).
- **Secondary Sectioning:** `surface-container` (#e7eefa).
- **Floating Interactive Elements:** `surface-container-lowest` (#ffffff).
- **Active Selection/High Contrast:** `primary_fixed` (#d9e2ff).

### The "Glass & Gradient" Rule
Floating elements (like a map navigation overlay) should utilize **Glassmorphism**. Use semi-transparent `surface_container_highest` (#dbe3ef) with a 20px backdrop blur. 

### Signature Textures
Avoid flat, "dead" surfaces. For primary CTAs and hero headers, use a subtle linear gradient transitioning from `primary` (#003178) to `primary_container` (#0d47a1) at a 135-degree angle. This adds a subtle "soul" and depth to the interface.

---

## 3. Typography
We utilize **Inter** to deliver a clean, utilitarian aesthetic that mirrors high-end automotive instrumentation.

- **Display Scale (`display-lg` to `display-sm`):** Reserved for high-impact status updates (e.g., "Parked," "Available"). These should be set with a slightly tighter letter-spacing (-0.02em) to feel intentional and editorial.
- **Headline Scale (`headline-lg` to `headline-sm`):** Used for primary navigation titles. Place these asymmetrically to create a custom, non-template feel.
- **Body Scale (`body-lg` to `body-sm`):** Primary information. Use `on_surface_variant` (#434652) for secondary body text to reduce visual noise while maintaining high legibility.
- **Label Scale (`label-md` to `label-sm`):** Strictly for small metadata or button text. Must always be uppercase with +0.05em letter-spacing for premium readability.

---

## 4. Elevation & Depth
In this system, depth is a function of light and tone, not shadows and lines.

- **The Layering Principle:** Stacking is the primary way to show hierarchy. A `surface-container-lowest` (#ffffff) card placed on top of a `surface-container-low` (#edf4ff) background creates a natural, soft lift.
- **Ambient Shadows:** When an element must "float" (e.g., a map pin detail), use an extra-diffused shadow. 
    - **Shadow Color:** `on_surface` (#141c24) at 6% opacity.
    - **Blur:** 24px - 40px.
- **The "Ghost Border" Fallback:** If a border is required for accessibility (e.g., in high-glare environments), use the `outline_variant` (#c3c6d4) at 15% opacity. Never use 100% opaque borders.
- **Glassmorphism:** Use `surface_container_highest` (#dbe3ef) at 70% opacity with a `backdrop-filter: blur(12px)` for overlays. This integrates the UI with the map background rather than feeling "pasted" on.

---

## 5. Components

### Buttons
- **Primary:** Large, `primary` (#003178) background with `on_primary` (#ffffff) text. Use the `lg` (0.5rem) roundedness scale. No borders.
- **Secondary:** Use `secondary_container` (#a0f399) with `on_secondary_container` (#217128) for high-visibility "Available" actions.
- **Tertiary:** No background. Use `primary` (#003178) text in `label-md` bold.

### Cards & Lists
- **Rule:** Forbid the use of divider lines.
- **Implementation:** Separate parking list items using `0.75rem` of vertical white space or by alternating between `surface_container_low` and `surface_container_lowest`.

### Input Fields
- Use `surface_container_high` (#e1e9f4) as the fill color.
- Instead of a traditional bottom border, use a `2px` thick highlight in `primary` (#003178) only when the field is focused.

### Parking Slot Indicators (Specific Component)
- **Available:** `secondary` (#1b6d24) with a subtle glow (ambient shadow) of the same color.
- **Occupied:** `surface_dim` (#d3dbe6) to recede into the background.
- **Reserved:** `tertiary_container` (#14581b) to indicate a premium status.

---

## 6. Do's and Don'ts

### Do:
- **Prioritize Negative Space:** If a screen feels crowded, increase the padding rather than adding a divider.
- **Glanceable Hierarchy:** Ensure the most important info (e.g., Price or Distance) is at least `headline-md` size.
- **Intentional Asymmetry:** Align headlines to the left but allow secondary data to float with generous right-side margins to create an editorial feel.

### Don't:
- **No Heavy Shadows:** Never use dark, muddy shadows. They kill the "clean" aesthetic.
- **No Pure Black:** Use `on_surface` (#141c24) for text to maintain a premium tonal range.
- **No "Default" Grids:** Avoid perfectly centered, symmetrical layouts. They feel like templates. Move the focal point to create visual interest.
- **No 1px Lines:** Do not use lines to separate content. Use the Tonal Layering Principle.