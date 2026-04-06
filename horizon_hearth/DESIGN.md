# Design System Document: The Scholarly Sanctuary

## 1. Overview & Creative North Star
**Creative North Star: The Living Library**
This design system moves away from the sterile, cold interfaces of traditional EdTech. Instead, it draws inspiration from the tactile experience of a premium academic journal or a sunlight-drenched library. We are building a "Scholarly Sanctuary"—a space that feels intellectually stimulating yet emotionally safe.

The experience is defined by **Intentional Asymmetry** and **Editorial Breathing Room**. We do not fill every corner of the grid; we allow content to sit off-center, using white space as a functional element to reduce cognitive load. Overlapping elements—such as an image slightly breaking the boundary of its container—convey a sense of organic growth and creative exploration rather than rigid computation.

## 2. Colors: Tonal Depth & The "No-Line" Rule
The palette is rooted in nature and antiquity: Sage Greens (`primary`), Terracotta (`secondary`), and Ocher (`tertiary`) set against a parchment-like Cream (`background`).

### The "No-Line" Rule
**Explicit Instruction:** 1px solid borders for sectioning are strictly prohibited. The UI must be defined by "Color Blocking" and "Tonal Shifts." 
*   To separate the Header from the Hero: Transition from `surface` to `surface-container-low`.
*   To separate a Sidebar: Use `surface-container` against a `surface` background.
*   **Result:** The interface feels like a single, cohesive canvas rather than a series of disconnected boxes.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper.
*   **Base Layer:** `surface` (#fcf9f0) – Use for the widest layout areas.
*   **Secondary Layer:** `surface-container-low` (#f6f3ea) – Use for secondary content zones.
*   **Active/Interactive Layer:** `surface-container-lowest` (#ffffff) – Use for cards or inputs that the user needs to "pick up" or interact with. This creates a natural, soft lift.

### Signature Textures & The "Glass" Rule
*   **The Sage Gradient:** For primary CTAs or Hero backgrounds, use a subtle linear gradient from `primary` (#4e6149) to `primary_container` (#667a61). This adds a "velvet" texture that feels premium and bespoke.
*   **Glassmorphism:** Use `surface` at 70% opacity with a `24px` backdrop-blur for floating navigation bars. This allows the warm sage or terracotta highlights to "bleed through" as the user scrolls, creating a sense of depth and fluidity.

## 3. Typography: The Editorial Voice
We use **Inter** not as a standard system font, but as a clean, modernist anchor for a high-end editorial layout.

*   **Display (Display-LG/MD):** These are our "Opening Statements." Use `on_surface` with a slightly tighter letter-spacing (-0.02em). These should be used in asymmetric layouts, often pushed to the left or right margins to create visual interest.
*   **Headlines & Titles:** Use `primary` (#4e6149) for headlines to reinforce the "Sage" academic identity. It feels softer and more empathetic than pure black.
*   **Body (Body-LG/MD):** Inter’s high x-height ensures readability. Use `on_surface_variant` (#444841) for long-form reading to reduce eye strain against the cream background.
*   **Labels:** Always in `secondary` (#94492d) or `tertiary` (#73572f) to act as "Marginalia"—guiding the user through the "text" of the application with warm, earthy accents.

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are too "digital" for this aesthetic. We use **Tonal Layering** to convey importance.

*   **The Layering Principle:** Instead of a shadow, place a `surface-container-lowest` card on top of a `surface-container` background. The subtle shift from #ffffff to #f1eee5 provides all the hierarchy required.
*   **Ambient Shadows:** For high-level modals only. Use `on_surface` at 4% opacity with a `48px` blur and `12px` Y-offset. It should feel like a soft glow of light, not a shadow.
*   **The "Ghost Border" Fallback:** If accessibility requires a stroke, use `outline_variant` (#c4c8be) at **20% opacity**. It should be barely perceptible—a whisper of a boundary.

## 5. Components: Softness & Empathy
All components utilize a base **12px (`md`) or 16px (`lg`) corner radius** to remove "sharpness" and reinforce an approachable, friendly environment.

*   **Buttons:**
    *   *Primary:* Sage gradient (`primary` to `primary_container`) with `on_primary` text. No border.
    *   *Secondary:* `secondary_container` (#fd9e7b) background. This terracotta tone should be used sparingly for "Growth" actions.
*   **Cards & Lists:** 
    *   **Prohibition:** Never use divider lines. 
    *   **Alternative:** Use `16px` of vertical white space and a subtle background shift to `surface-container-high` on hover.
*   **Input Fields:**
    *   Use `surface-container-lowest` for the field background. 
    *   Focus state: A `2px` soft glow of `primary_fixed` (#d3e9cb) rather than a harsh solid line.
*   **Progress Indicators:**
    *   Use organic, thicker lines (8px) with `primary` for completed states and `primary_fixed` for the track. This feels like a hand-drawn highlighter mark.

## 6. Do's and Don'ts

### Do:
*   **Do** embrace negative space. If a layout feels "empty," it’s likely working.
*   **Do** use `secondary` (Terracotta) for moments of achievement or "Aha!" educational milestones.
*   **Do** use Inter's Bold weights for titles to create a strong vertical rhythm.

### Don't:
*   **Don't** use pure black (#000000). Use `on_surface` (#1c1c17) for all dark text to maintain the "ink on paper" warmth.
*   **Don't** use standard 8px rounding. Stick to the `12px` (md) and `16px` (lg) scale to ensure the "Soft Academic" feel.
*   **Don't** use centered layouts for everything. Try "Editorial Spacing": align the headline to the left and the body text to a narrower column on the right.