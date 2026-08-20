# Alliance Motion - Claude Handoff

## Source of truth
This repository contains the approved client-presentation art direction for **Alliance Motion**. Preserve the visual language. Do not replace it with generic SaaS, dashboard, hospital-template, or shadcn-style layouts.

## First task in Claude
1. Audit the repository before editing.
2. Run the site and review the client walkthrough: Home -> Knee -> Provider -> Location -> Book.
3. Preserve typography scale, Alliance blue/orange hierarchy, photography-led composition, cinematic navy sections, rounded editorial surfaces, and conversion hierarchy.
4. Make changes incrementally and show diffs.

## Production evolution
The static prototype should eventually migrate to a production framework (recommended: Next.js + TypeScript) while maintaining pixel-level art direction. Add React Three Fiber/Three.js only where it materially improves the Digital Twin and knee anatomy experience. Use GSAP selectively for scroll choreography.

## Content safety
Do not invent doctors, credentials, awards, award years, review counts, ratings, locations, procedures, insurance participation, recovery times, success rates, patient quotes, or medical outcomes. Verify client content before presenting it as fact.

## Media
Prioritize approved Alliance photography and video. The futuristic anatomy layer should complement real Alliance people, facilities and care environments, not replace them.

## Accessibility/performance
Maintain semantic HTML, keyboard access, visible focus, reduced-motion support, readable contrast, responsive touch targets and fast initial content rendering. Do not block basic navigation on WebGL.
