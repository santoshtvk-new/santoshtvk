# Portfolio v2

## Changes

- Floating navigation, dark and light palettes, and a pointer-responsive projected 3D trefoil. Motion stops offscreen and starts paused when reduced motion is requested.
- Three scripted browser simulations with optional failed assertions. The examples do not execute Python, SQL, credentials or network requests.
- Ctrl/Cmd + K opens a limited navigation terminal. It never evaluates commands.
- Skill groups use examples instead of self-rated percentages.
- Quest adds skyline parallax, stage colors, shields, pause on blur, fixed 60 Hz physics and a continuous finish platform.
- Each new milestone replaces the local checkpoint. Load checkpoint restores score, collected gems and cleared enemies with fresh lives. Restart starts a new run. Storage is local to the browser and origin. If blocked, retry works in memory.

## cPanel preview

Download the branch ZIP and extract it. Upload the contents of its inner folder to a separate preview directory under public_html. Keep index.html, portfolio/, Profile.pdf and santosh_tvk_automation_quest/ together with the existing assets. Check relative links and the correct domain document root. No build, package installation, Flask application or server changes are required. Back up the existing site before replacing production files.

## Review checklist

- Open both pages at phone and laptop widths. Check menu, contrast, portrait, PDF and project links.
- Switch theme, pause motion, try keyboard navigation, project filters and all three scenarios with and without failure.
- Play using keyboard and touch. Leave the tab, resume, reload and restore. Check all 11 milestones.
- Measure performance and accessibility on the deployed preview.

## Release validation · 2 January 2027

Added sample interactions for the project gallery, scroll-driven timeline motion, stage wireframes, moving limbs, double jump and opt-in synthesized effects. Smaller screens show a closer camera. Mission messages sit below the controls.

Local Chromium 131 with Playwright passed the following checks.

- Both pages at 320, 390, 768, 1024 and 1440 pixels with no horizontal overflow or unexpected page errors.
- Mobile menu and fragment targets, theme toggle, terminal navigation, all filters, sample interactions and six simulation outcomes.
- Keyboard play, touch emulation, pause, checkpoint reload and audio toggle. Instrumented game physics reached the finish and restored each of 11 chapters from an isolated test state.
- Automated axe WCAG 2 A/AA and 2.1 AA checks on both portfolio themes and the quest returned no violations in the scanned states.

These were local tests. Physical devices, Safari, Firefox, hosting performance and production deployment were outside the tested environment. An automated scan cannot establish full accessibility conformance.
