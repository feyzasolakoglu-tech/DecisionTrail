# DecisionTrail — Phase / Stage / Commit / Version Roadmap

Commits represent **tested meaningful increments**, not a strict one-commit-per-stage rule.

| Phase | Stage | Deliverable | Example commit | Version checkpoint |
|---|---|---|---|---|
| 0 Setup | 00 Product blueprint | Scope, UI rules, mockups, folder layout | `docs: establish DecisionTrail product blueprint` | — |
| 0 Setup | 01 Integration spike | Minimal UI invokes C and shows output | `chore: validate UI to C integration` | — |
| 1 Core | 02 Data structures | Decision / option / criterion models | `feat: add decision data structures` | — |
| 1 Core | 03 Decision management | Create/edit/delete, initial storage | `feat: implement decision management` | v0.1.0 |
| 2 Workspace | 04 Main interface | Home + New Decision first version | `feat: create desktop decision workspace` | — |
| 2 Workspace | 05 UI integration | UI operations call C core | `feat: connect decision UI to C core` | v0.2.0 |
| 3 Analysis | 06 Weighted scoring | Criteria, weights, ratings, validation | `feat: implement weighted scoring` | — |
| 3 Analysis | 07 Snapshot | Record selected option and original expectations | `feat: preserve decision snapshots` | v0.3.0 |
| 4 Reflection | 08 Outcome review | Actual results and expectation comparison | `feat: add outcome reviews` | v0.4.0 |
| 4 Reflection | 09 History & insights | Search/filter, conservative basic metrics | `feat: add decision history and insights` | v0.5.0 |
| 5 Release | 10 UX & tests | Error cases, Turkish text, polish | `fix: validate forms and polish UI` | — |
| 5 Release | 11 Windows release | Build/package, README, screenshots | `chore: prepare first stable release` | v1.0.0 |

## Definition of done for a stage

- The stage's intended behavior works on Windows.
- Normal, empty, and invalid inputs are checked as relevant.
- Key C structures/algorithms and UI-to-C data flow can be explained.
- No unintentional regression of previous completed stages.
- Commit contains focused source changes and has a meaningful message.

## Deferred ideas

- Sensitivity analysis (What Changes the Decision?)
- Similar past-decision suggestions
- Statistical pattern detection beyond basic summaries
- User accounts, cloud sync, mobile app, paid AI services
