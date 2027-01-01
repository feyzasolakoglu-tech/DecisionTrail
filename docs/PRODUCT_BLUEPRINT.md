# DecisionTrail — Product Blueprint v0.0

## Purpose

Help individuals think through meaningful decisions, preserve their reasoning and expectations at decision time, and compare expectations with later outcomes.

## Primary audience

University students and early-career individuals; usable for education, career, projects, and personal goals.

## User journey

1. **Create a decision:** name it and optionally assign a category/context.
2. **Add options:** at least two alternatives for a comparison; annotate pros, cons, risks, and assumptions.
3. **Compare:** qualitative reflections always available; optional weighted scores.
4. **Commit a choice:** select an option, explain why, record measurable expectations and review date.
5. **Review the outcome:** add actual result, lessons learned, and any unexpected circumstances.
6. **Learn:** view decision history and, with enough comparable data, cautiously described patterns.

## Primary navigation (four sections only)

- **Home:** active decisions, reviews due, one prominent New Decision action.
- **New Decision:** a short guided flow for options, comparison, and choosing.
- **History:** searchable/filterable past decisions and their review status.
- **Insights:** understandable summaries; show empty/insufficient-data states.

Other flows (option comparison, finalize, outcome review) are contextual steps, **not** extra primary tabs.

## Essential rules

- Comparison requires at least two options.
- Qualitative comparison does not depend on scoring.
- In scoring mode the user sets criteria, 0–10 option ratings, and relative importance weights; weight sum should be 100%.
- Missing ratings are not silently treated as zero.
- A high score is a weighted preference, **not** a probability of success or an automatic recommendation.
- Record the committed choice's reasoning/expectations as a historical snapshot.
- An unfavorable outcome alone does not mean the decision was poorly reasoned.
- No forced user accounts, cloud services, or paid AI integrations in v1.0.
- Local data should be exportable and deletable.

## Release boundaries

First release: creating decisions, comparing alternatives, optional scoring, recording choices, local persistence, outcome reviews, basic history/insights.

Later: sensitivity analysis, comparisons with similar past decisions, richer pattern detection. Avoid adding these early if they destabilize the core.
