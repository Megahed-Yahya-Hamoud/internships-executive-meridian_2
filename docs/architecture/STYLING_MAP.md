# Styling & Light/Dark Theme Map — Executive Meridian

- **Pre-paint Theme Bootstrap:** `index.html` checks `localStorage.getItem("em_theme_preference")` (falling back to `prefers-color-scheme`) and assigns `data-theme="light" | "dark"` before React mounts, preventing theme flash.
- **Design Tokens (`src/styles/tokens.css`):**
  - **Light Mode (`[data-theme="light"]`):** Warm ivory canvas (`--em-bg: #faf9f6`), crisp cards (`--em-surface: #ffffff`), editorial navy ink (`--em-text: #0f2942`), teal accent (`--em-accent: #0d9488`), and warm gold tags (`--em-gold-fg: #b45309`).
  - **Dark Mode (`[data-theme="dark"]`):** Midnight navy canvas (`--em-bg: #07131f`), deep slate-blue surfaces (`--em-surface: #0d1e30`), cool light text (`--em-text: #f0f6fc`), luminous teal accent (`--em-accent: #2dd4bf`), and amber highlights (`--em-gold-fg: #fbbf24`).
- **Global Styles (`src/styles/global.css`):** Defines `.em-utility-bar`, `.em-header`, `.em-filter-bar`, `.em-row-card`, `.em-card`, `.em-gold-tag`, `.em-teal-tag`, `.em-skeleton`, `.em-marquee-wrap`, and `.em-toast-stack`.
