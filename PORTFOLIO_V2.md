# Portfolio v2 · review branch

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

## Remaining work

Full browser and device QA, bespoke stage artwork, audio, additional powers and project-specific interactive previews remain future work.
