# BOTLEAGUE Landing Page Walkthrough

This document outlines the architecture, features, and visual design system implemented for the **BOTLEAGUE** landing page.

---

## 🚀 Key Accomplishments & Features

### 1. Visual Foundation & Aesthetics
- **Futuristic Theme:** Sleek dark-mode aesthetic utilizing `zinc-950` as the base canvas, combined with neon accents (`rose-600` for primary indicators, `cyan-400` for highlights, and `yellow-500` for special recommended highlights).
- **Moving Cybernetic Background:** Integrates a moving grid pattern (`src/assets/bg_arena.png`) animated with a slow diagonal pan (`animate-bg-pan`), layered with a 90% solid dark overlay to keep it subtle and elegant.
- **Photorealistic Discipline Backdrops:** Maps 6 high-fidelity, custom-generated robotic illustrations to the Competition Disciplines card backgrounds with transparent dark overlays for maximum legibility.
- **Glassmorphism Design Tokens:** Defined custom utilities in `src/index.css` for a textured background (noise overlays, glowing cards on hover, and custom-styled crimson-red scrollbars).
- **Typography:** Imported Google Fonts (`Orbitron` for display headers and subheadings, `Inter` for readable body copy) to create a premium gaming arena identity.

### 2. Micro-Animations & Scroll-Triggered Effects
- **Scroll-Triggered Reveals:** Developed a custom `useScrollAnimation` hook that uses the `IntersectionObserver` API to gracefully fade and slide sections into view as the user scrolls.
- **Animated Metric Counters:** Built a `useCountUp` hook which dynamically animates target stats (e.g., Teams: 400+, Prizes: ₹25L+, Cities: 12+) from zero to their target numbers upon entering the viewport.
- **Dynamic CSS Animations:** Applied custom floating animations (`animate-float` and `animate-glow-pulse`) to the main hero robot graphics, making the interface feel alive.

### 3. Interactive Component Logic
- **Tournament Bracket:** Renders a visual tree connecting active competitors (e.g., Vortex Bot vs Titan X) with score states and dynamic lines.
- **Live Event Ticker:** Embedded a notification ticker at the very top of the page reflecting live, real-time stadium updates.
- **Searchable Leaderboard:** Implemented an instantaneous search bar that filters team standings dynamically based on the user's keystrokes.
- **Dynamic Registration Modals:** Allows users to select an upcoming event, fill out form details, and receive immediate state feedback (successful registrations are tracked globally on the page with emerald checkmarks).
- **Role Applications:** Validated forms for Judges, Volunteers, and Community Members with customized validation feedback and clean success-state cards upon submission.
- **Expandable FAQ Section:** Added a highly responsive Accordion FAQ section with state-driven expand/collapse triggers and smooth height transitions.

---

## 🛠️ Tech Stack & Directory Structure

- **Framework:** React + TypeScript + Vite
- **Styling:** Tailwind CSS (v4) with custom properties defined in `src/index.css`
- **Icons:** Lucide Icons (`lucide-react`)
- **Key Files:**
  - `src/App.tsx`: Central component containing page sections, state management, and hooks.
  - `src/index.css`: Global styles, keyframe definitions (`fade-up`, `glow-pulse`, `shimmer`, `ticker`, `float`), and custom utility classes.

---

## 💻 Running the Project Locally

To run the development server locally, execute the following commands in the project folder:

```powershell
# 1. Navigate to the project directory
C:\Users\hp\.gemini\antigravity\scratch\botleague

# 2. Run the development server
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) in your browser to view the application.
