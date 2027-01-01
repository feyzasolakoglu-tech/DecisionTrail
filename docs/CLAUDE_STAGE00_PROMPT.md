# Prompt for Claude — Stage 00

We are designing **DecisionTrail**, a Windows desktop decision-support application. The app's core/business logic will be written in **C** separately, and you will primarily help us with a beautiful but simple user interface. We have not committed to an interface framework yet; Electron is one option, not a requirement.

## Product concept

A person can create a decision (education, career, projects, or personal goals), compare at least two alternatives using pros/cons/risks, optionally turn on weighted scoring, choose an option and record their expectations, then return later to review what actually happened. Later the app can show basic decision-history insights. The app never decides on the person's behalf.

## Visual direction

Soft Editorial: minimal, calm, aesthetically refined, warm white `#F7F5F1`, charcoal `#292B34`, muted lavender `#9B8AB8`, sage `#B9C5B3`. Spacious layouts and legible type; not a noisy AI dashboard or corporate admin panel.

## UX limits

**Only four primary navigation options:** Home, New Decision, History, Insights. Decision details and outcome review are contextual views, not extra main tabs. One prominent primary call-to-action on Home; step-by-step creation form; optional scoring hidden unless turned on. Clear empty states and Turkish text support. Favor usability over decorative effects.

## Current request: Stage 00 only

1. Propose a concise visual concept and UX layout for **Home** and the **New Decision** flow.
2. Describe a simple component hierarchy and interaction between these two views.
3. Propose at most two UI framework approaches, including tradeoffs for integrating with an external C core later, Windows distribution, and maintenance. No paid service dependency.
4. Recommend the simplest reasonable option, without prematurely implementing C integration.
5. Provide a lightweight, visually cohesive mock prototype using **sample data only**, if possible, with files clearly separated. Keep this strictly a UI prototype, not the full application. No account/login or cloud backend.
6. Do not generate the entire multi-page application or invent advanced features. Pause after Stage 00 for review.

Success criterion: a first design I would enjoy using, with easy navigation and no overwhelming quantity of controls.
