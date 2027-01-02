/* Invented everyday decisions in the full model shape. Dates are relative to today. */
function sample({ id, options, chosen, priorities = [], ...rest }) {
  const full = options.map((o, i) => ({ id: id * 10 + i, fit: {}, pros: [], cons: [], risks: [], ...o }));
  return { id, description: "", expectation: "", reflection: "", reviewDate: null,
    ...rest, priorities, options: full, chosenOptionId: full[chosen].id };
}

const SAMPLE_DECISIONS = [
  sample({ id: 1, title: "Eve bir kedi almalı mıyım?", description: "Evde uzun süre yalnız kalmasından çekiniyorum.",
    priorities: [{ id: 11, name: "Huzur", weight: 3 }],
    options: [
      { name: "Önce geçici yuva olmak", fit: { 11: 2 }, pros: ["Alışıp alışamadığımı görürüm"], risks: ["Ayrılmak zor gelebilir"] },
      { name: "Hemen sahiplenmek", fit: { 11: 1 }, cons: ["Geri dönüşü zor"] }
    ],
    chosen: 0, expectation: "Bir ay içinde düzenimin oturmasını bekliyorum.",
    createdAt: addDays(-20), reviewDate: addDays(0) }),
  sample({ id: 2, title: "Bu yaz deniz mi, yayla mı?", options: [{ name: "Yaylaya gitmek" }, { name: "Deniz kenarı" }],
    chosen: 0, createdAt: addDays(-24), reviewDate: addDays(22) }),
  sample({ id: 3, title: "Eski koltuğu yenilesem mi, değiştirsem mi?",
    options: [{ name: "Kumaşını yeniletmek" }, { name: "Yeni koltuk almak" }], chosen: 0, createdAt: addDays(-46) }),
  sample({ id: 4, title: "Yürüyüşü sabaha mı, akşama mı koysam?",
    options: [{ name: "Sabah yürümek" }, { name: "Akşam yürümek" }], chosen: 0,
    createdAt: addDays(-74), reviewDate: addDays(-40), reflection: "Sabah sürdürmek daha kolay oldu." })
];
