# DecisionTrail

> Every decision leaves a story.

DecisionTrail is a personal decision-support desktop application. It helps people examine options **before** a decision, record what they expected, and reflect on what actually happened **after** the decision.

## Product promise

**Think -> Choose -> Reflect -> Learn**

The app is intended for education, career, project, and personal-goal decisions. It does not make decisions on the user's behalf and does not claim that a weighted score predicts success.

## Technology direction

- **Core:** C (decision models, scoring, persistence, review logic)
- **Interface:** To be prototyped with Claude; UI language/framework is not restricted to C. Electron is a candidate, **not a final decision**.
- **Platform for first release:** Windows desktop
- **Cost:** No required paid API, hosted backend, or subscription to run the app
- **Data:** Stored locally in the first release

## Stage 00 status

- [x] Product scope documented
- [x] UI direction brief drafted
- [x] Phases, stages, version checkpoints outlined
- [ ] Review the first visual proposal / mockup
- [ ] Validate the proposed C-to-UI integration in Stage 01

## Repository layout

```text
DecisionTrail/
├── core/                  # C implementation (later stages)
├── ui/                    # Claude-assisted interface (later stages)
├── tests/                 # Tests (later stages)
├── assets/                # App assets (later stages)
├── docs/
│   ├── PRODUCT_BLUEPRINT.md
│   ├── UI_BRIEF.md
│   ├── ROADMAP.md
│   └── CLAUDE_STAGE00_PROMPT.md
├── .gitignore
└── README.md
```

## Working agreement

1. Implement and test changes in small stages.
2. Understand key C algorithms, data flow, and UI integration before accepting a stage.
3. Commit meaningful tested increments, not arbitrary calendar intervals.
4. Tag completed version milestones.
5. Avoid feature bloat: keep the interface calm, readable, and progressively disclosed.

## Current stage

**Phase 0 / Stage 00 — Product Blueprint & Visual Direction**

Suggested first commit after reviewing files: `docs: establish DecisionTrail product blueprint`
