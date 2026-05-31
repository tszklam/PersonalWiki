# Website Design Recreation

When asked to replicate a website design from a reference image:

## Workflow

1. Generate a single `index.html` using Tailwind CSS via CDN. All content inline, no external files unless requested.
2. Screenshot the rendered page with Puppeteer (`npx puppeteer screenshot index.html --fullpage`). Capture distinct sections individually if needed.
3. Compare the screenshot against the reference image. Check for mismatches in:
   - Spacing and padding (measure in px)
   - Font sizes, weights, and line heights
   - Colors (exact hex values)
   - Alignment and positioning
   - Border radii, shadows, and effects
   - Responsive behavior
   - Image/icon sizing and placement
4. Fix every mismatch found. Edit the HTML/Tailwind code.
5. Re-screenshot and compare again.
6. Repeat steps 3–5 until the result is within ~2–3px of the reference everywhere.

Always do at least 2 comparison rounds. Only stop when the user says so or when no visible differences remain.

## Technical Defaults

- Tailwind CSS via CDN: `<script src="https://cdn.tailwindcss.com"></script>`
- Use placeholder images from `https://placehold.co/` when source images aren't provided
- Mobile-first responsive design
- Single `index.html` unless the user requests otherwise

## Rules

- Do not add features, sections, or content not present in the reference image
- Match the reference exactly — do not "improve" the design
- If the user provides CSS classes or style tokens, use them verbatim
- When comparing screenshots, be specific (e.g. "heading is 32px but reference shows ~24px", "gap between cards is 16px but should be 24px")
