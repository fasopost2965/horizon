# Design System Specification

## 1. Overview & Creative North Star: "The Cognitive Gallery"

This design system is built upon the North Star of **"The Cognitive Gallery."** In an educational context, data and insight should not feel like a cluttered spreadsheet; they should feel like a curated exhibition. We move away from the rigid, boxy constraints of traditional LMS platforms to create an environment that feels expansive, authoritative, and intellectually stimulating.

By leveraging intentional white space, tonal depth, and high-contrast editorial typography, we transform "administrative tasks" into "insights." We reject the "template" look by utilizing asymmetrical data arrangements and overlapping depth layers, ensuring the interface feels like a premium, custom-tailored workspace for educators and learners alike.

---

## 2. Colors & Surface Architecture

Our palette is anchored in intellectual blues and crisp whites, punctuated by high-energy secondary accents. However, the sophistication lies in the *application* of these tones.

### The "No-Line" Rule
To maintain a high-end editorial feel, **1px solid borders are strictly prohibited** for sectioning. Structural boundaries must be defined through background color shifts.
*   **Navigation Sidebar:** `surface-container-low` (#f2f4f6)
*   **Main Canvas:** `background` (#f7f9fb)
*   **Content Cards:** `surface-container-lowest` (#ffffff)

### Surface Hierarchy & Nesting
Treat the UI as physical layers. An inner "Action Card" (Lowest) should sit on a "Section Background" (Low), which rests on the "Global Surface" (Standard). This tonal stepping creates a natural flow of information without the visual noise of lines.

### The "Glass & Gradient" Rule
Floating elements, such as top-level modals or hover-state popovers, should utilize `surface-container-lowest` with a 85% opacity and a `20px` backdrop-blur. 
*   **Signature Textures:** For primary Action Banners at the foot of the layout, use a linear gradient: `primary` (#005ac2) to `primary-container` (#2573e6) at a 135-degree angle. This provides a tactile "soul" to the platform’s interactive anchors.

---

## 3. Typography: The Editorial Voice

We pair the geometric precision of **Inter** with the modern, high-character personality of **Plus Jakarta Sans**.

*   **The Narrative (Plus Jakarta Sans):** Used for `display` and `headline` tiers. The wide apertures and modern curves provide an authoritative yet welcoming tone. 
    *   *Usage:* "Bonjour, ACHRAF!" should utilize `headline-lg` to greet the user with impact.
*   **The Utility (Inter):** Used for `title`, `body`, and `label` tiers. This ensures maximum legibility for complex data sets and instructions.
*   **Scale Contrast:** Always pair large `headline-md` titles with `body-sm` metadata to create a clear informational hierarchy. Avoid "middle-ground" sizing; go big for impact or small for utility.

---

## 4. Elevation & Depth: Tonal Layering

Traditional drop shadows are replaced with **Ambient Lighting**. We achieve depth through the physics of light, not the artifice of lines.

*   **The Layering Principle:** A `surface-container-highest` (#e0e3e5) element is used for the most recessive backgrounds, while `surface-container-lowest` (#ffffff) is used for the most interactive, elevated cards.
*   **Ambient Shadows:** For floating action buttons or active cards, use an extra-diffused shadow: `0 12px 32px -4px rgba(25, 28, 30, 0.06)`. The tint is derived from `on-surface` (#191c1e) to ensure the shadow looks like a natural occlusion of light.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility (e.g., in high-contrast mode), use `outline-variant` (#c1c6d6) at **15% opacity**.
*   **Asymmetry:** Allow charts and data visualizations to "bleed" toward the edges of their containers, breaking the rigid internal padding to create a more dynamic, editorial composition.

---

## 5. Components

### Primary Buttons
*   **Style:** `primary` (#005ac2) background with `on-primary` (#ffffff) text.
*   **Shape:** `md` (0.375rem) corner radius.
*   **State:** On hover, shift to `primary-container` (#2573e6) with a subtle ambient shadow.

### Content Cards
*   **Background:** `surface-container-lowest` (#ffffff).
*   **Padding:** Use a generous `xl` (2rem) internal padding to allow data to "breathe."
*   **Interaction:** Forbid divider lines. Use `body-sm` text in `on-surface-variant` (#414754) to create separation between list items within a card.

### Progress Bars & Data Viz
*   **Progress:** Use `secondary` (#9d4300) for achievement-based metrics and `tertiary` (#b91a24) for critical attention areas.
*   **Charts:** Forgo heavy axes and grid lines. Use `outline-variant` (#c1c6d6) at 20% opacity for minimal orientation.

### Signature Action Banners
*   Located at the bottom of the viewport. These use the **Signature Texture** gradient.
*   Buttons within these banners should be `surface-container-lowest` (#ffffff) with `primary` (#005ac2) text to create high-contrast call-outs.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use `display-lg` for single-metric callouts (e.g., the number "3" in classes) to turn data into art.
*   **Do** use asymmetrical layouts where the sidebar and content area have different vertical rhythms.
*   **Do** leverage `secondary-container` (#fd761a) for highlights that need to draw the eye without signifying an error.

### Don't
*   **Don't** use 100% black text. Always use `on-surface` (#191c1e) for a softer, premium feel.
*   **Don't** use "Card-in-Card" patterns with multiple borders. Use background color shifts instead.
*   **Don't** use default Material Design shadows. They are too heavy for the "Cognitive Gallery" aesthetic. Stick to Tonal Layering or Ambient Shadows.
*   **Don't** cram content. If a section feels busy, increase the spacing scale rather than adding a divider.