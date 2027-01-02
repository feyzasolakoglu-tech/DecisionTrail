/*
 * The only place the UI asks for "business logic". Later, replace the body with
 * a call to the C core. It already returns a Promise.
 *
 * input:  { priorities: [{ id, name, weight: 1|2|3 }],
 *           options:    [{ name, fit: { [priorityId]: 0|1|2 } }] }
 * output: { criteria: [{ name, weight, state: "none"|"partial"|"even"|"lead", leaders: [name] }],
 *           scores:   [{ name, percent: number|null }] }
 */
const Core = {
  async compare({ priorities, options }) {
    const criteria = priorities.map(p => {
      const values = options.map(o => o.fit[p.id]);
      const rated = values.filter(v => v !== undefined).length;
      const result = { name: p.name, weight: p.weight, leaders: [] };
      if (rated === 0) return { ...result, state: "none" };
      if (rated < options.length) return { ...result, state: "partial" };
      const best = Math.max(...values);
      const leaders = options.filter((o, i) => values[i] === best).map(o => o.name);
      return leaders.length === options.length
        ? { ...result, state: "even" }
        : { ...result, state: "lead", leaders };
    }).sort((a, b) => b.weight - a.weight);

    const max = priorities.reduce((sum, p) => sum + p.weight * 2, 0);
    const scores = options.map(o => ({
      name: o.name,
      percent: max && priorities.every(p => o.fit[p.id] !== undefined)
        ? Math.round(100 * priorities.reduce((sum, p) => sum + p.weight * o.fit[p.id], 0) / max)
        : null
    }));
    return { criteria, scores };
  }
};
