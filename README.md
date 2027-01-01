# DecisionTrail

> *Every decision leaves a story.*

**Status:** Early development · C core in progress · Desktop app not yet released

DecisionTrail is a personal decision-support application designed for **everyday choices and bigger life decisions**. The goal is simple: explore your options, understand what matters to you, make your own choice, and look back later to see what you learned.

Rather than telling people what to do, DecisionTrail aims to make the thinking behind their decisions easier to understand.

## The idea

**Think → Compare → Choose → Reflect**

- **Think:** Describe a decision in your own words, without predefined categories.
- **Compare:** Explore alternatives, advantages, disadvantages, and personal priorities.
- **Choose:** Record your choice and what you expected at the time.
- **Reflect:** Return later to compare expectations with outcomes and learn from past decisions.

The comparison experience is planned to be **optional and easy to understand**. Users should not need to know decision-analysis formulas to use the app.

## Current progress

The repository currently contains an **early C command-line prototype**, not a finished desktop application.

- [x] Define basic `Decision` and `Option` data structures.
- [x] Implement `addOption()` to add an alternative to a decision.
- [x] Validate empty inputs, name length, and option capacity.
- [x] Test adding alternatives and rejecting a sixth option when the current limit is five.
- [ ] Create, edit, and remove decisions through user input.
- [ ] Build the optional, user-friendly comparison logic.
- [ ] Save decisions and review outcomes locally.
- [ ] Integrate an elegant, simple desktop interface.
- [ ] Prepare a usable Windows release.

> **Note:** The five-option limit is a temporary implementation choice for the current prototype, not a permanent product rule.

## Built with / planned technology

- **Core logic:** C
- **Current prototype:** Console application compiled with GCC
- **Desktop interface:** In design; the framework is not finalized
- **Target platform:** Windows desktop
- **Data storage:** Local storage planned
- **Services:** No paid API or hosted service required for the planned core experience

## Run the current prototype

**Requirements:** GCC and a terminal (for example, PowerShell on Windows).

From the repository root:

```powershell
gcc main.c core/decision.c -o main.exe
.\main.exe
```

The program currently runs with **sample decisions defined in `main.c`**. Interactive decision entry and the graphical interface are not implemented yet.

## Project structure

```text
DecisionTrail/
├── core/       # C data structures and business logic
├── docs/       # Product blueprint, UI direction, and roadmap
├── tests/      # Planned automated tests
├── ui/         # Future desktop interface
├── assets/     # Visual assets
├── main.c      # Current prototype and manual tests
└── README.md
```

Development is organized into small, testable stages, with meaningful Git commits as features are completed.

---

*Started on January 1, 2027. More to come.*