# Design System Specification: The Luminous Slate

## 1. Overview & Creative North Star: "The Synthetic Obsidian"
This design system is engineered for the power user—the architect of data who operates in the quiet hours. The Creative North Star is **"The Synthetic Obsidian."** Unlike standard dark modes that rely on muddy greys and harsh lines, this system treats the interface as a singular, polished gemstone. 

We break the "template" look by eschewing traditional borders in favor of **Tonal Topography**. By utilizing deep slate foundations (`#0b1326`) and neon-infused accents (`#c3f5ff`), we create a high-contrast, editorial environment that feels both authoritative and ethereal. The layout should feel intentional and asymmetric; large `Display` typography should anchor the page, while functional elements float with surgical precision.

---

## 2. Colors: Tonal Depth vs. Structural Lines
The palette is a hierarchy of shadows and light. We do not "box" content; we "surface" it.

### The "No-Line" Rule
**Standard 1px borders are strictly prohibited for sectioning.** To define a new area, you must use a background shift. For example, a `surface-container-low` component should sit directly on a `surface` background. The shift in hex value is the boundary.

### Surface Hierarchy & Nesting
Depth is achieved through the physical metaphor of "stacking."
*   **Base Layer:** `surface` (#0b1326) – The infinite void.
*   **Secondary Layer:** `surface-container-low` (#131b2e) – For primary content blocks.
*   **Tertiary Layer:** `surface-container-high` (#222a3d) – For interactive elements and elevated cards.

### The "Glass & Gradient" Rule
To inject "soul" into the professional slate, use **Glassmorphism**. Floating menus should utilize `surface-container-highest` at 70% opacity with a `24px` backdrop-blur. 
*   **Signature Textures:** Main CTAs should not be flat. Apply a subtle linear gradient from `primary` (#c3f5ff) to `primary-container` (#00e5ff) at a 135-degree angle to simulate a glowing light source.

---

## 3. Typography: Editorial Authority
We use **Plus Jakarta Sans** for its geometric clarity and modern "ink traps," which remain legible even at high-contrast ratios.

*   **Display (lg/md/sm):** These are your anchors. Use `display-lg` (3.5rem) with `-0.04em` letter spacing for hero sections. It should feel massive, intentional, and slightly "Brutalist."
*   **Headline & Title:** Use these to create a clear narrative path. `headline-lg` (2rem) provides a rhythmic break between content blocks.
*   **Body (lg/md/sm):** Set `body-md` (0.875rem) as the workhorse. Ensure line-height is at least `1.6` to reduce eye strain during long sessions.
*   **Labels:** Use `label-sm` (0.6875rem) in all-caps with `0.08em` tracking for metadata to create a "technical" aesthetic.

---

## 4. Elevation & Depth: Tonal Layering
Traditional shadows look "dirty" on deep slate. We use light, not dark, to define space.

*   **The Layering Principle:** Place a `surface-container-lowest` (#060e20) card inside a `surface-container-low` (#131b2e) section to create a "recessed" look. This "cut-out" feel is more sophisticated than a raised shadow.
*   **Ambient Glows:** When an element must float (e.g., a Modal), use a shadow color tinted with `surface-tint` (#00daf3) at 6% opacity. The blur should be expansive (40px+) to mimic an ambient neon glow rather than a physical drop shadow.
*   **The "Ghost Border" Fallback:** If a border is required for high-density data, use `outline-variant` (#3b494c) at **15% opacity**. It should be felt, not seen.

---

## 5. Components: The Minimalist Primitives
All components strictly adhere to a **4px (0.25rem) corner radius**, maintaining a sharp, professional edge.

*   **Buttons:**
    *   *Primary:* Gradient fill (`primary` to `primary-container`) with `on-primary` (#00363d) text.
    *   *Secondary:* `surface-container-highest` background with a `Ghost Border`.
*   **Input Fields:** Use `surface-container-lowest` as the fill. On focus, the background remains static, but the "Ghost Border" transitions to 100% opacity `primary`.
*   **Cards & Lists:** **No dividers.** Separate list items using 12px of vertical white space or a subtle hover state shift to `surface-container-high`.
*   **Chips:** Use `secondary-container` (#11505a) with `on-secondary-container` (#8ac1cc) text. The low-saturation blue ensures they don't compete with primary actions.
*   **The "Data Stream" Component:** For long-form data, use a custom "Ghost List" where items are separated by a 1px vertical line of `primary` that only appears on the active/hovered row.

---

## 6. Do's and Don'ts

### Do:
*   **Use Asymmetry:** Place a `display-md` headline off-center to create a modern, editorial vibe.
*   **Embrace Negative Space:** Give content "room to breathe" to reduce the cognitive load of a dark interface.
*   **Layer with Intent:** Ensure each "step" in surface color represents a clear change in functionality or hierarchy.

### Don't:
*   **Don't use Pure Black:** Avoid `#000000`. It causes "smearing" on OLED screens and increases eye strain. Stick to the deep slate `surface` (#0b1326).
*   **Don't use 100% Opaque Dividers:** They break the "Synthetic Obsidian" flow.
*   **Don't over-round:** Keep corners at 4px. Anything higher (like 8px or 12px) softens the "Professional" edge and moves into "Consumer App" territory.
*   **Don't saturate the background:** Keep the slate neutral so the neon `primary` accents can do the heavy lifting of guiding the eye.