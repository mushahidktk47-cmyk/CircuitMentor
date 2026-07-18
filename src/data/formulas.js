export const TOPICS = [
  { name: "Ohm's Law", formula: "V = I × R", note: "Voltage equals current times resistance." },
  {
    name: "Power",
    formula: "P = V × I  =  I²R  =  V²/R",
    note: "Three equivalent ways to compute power depending on what you know.",
  },
  {
    name: "Series Resistance",
    formula: "R_total = R1 + R2 + ... + Rn",
    note: "Resistors in series simply add up.",
  },
  {
    name: "Parallel Resistance",
    formula: "1/R_total = 1/R1 + 1/R2 + ... + 1/Rn",
    note: "For two resistors: R_total = (R1×R2)/(R1+R2).",
  },
  {
    name: "Kirchhoff's Current Law (KCL)",
    formula: "ΣI_in = ΣI_out",
    note: "Current entering a node equals current leaving it.",
  },
  {
    name: "Kirchhoff's Voltage Law (KVL)",
    formula: "ΣV around a loop = 0",
    note: "The sum of voltage rises and drops around any closed loop is zero.",
  },
  {
    name: "Capacitor Charge",
    formula: "Q = C × V",
    note: "Charge stored equals capacitance times voltage.",
  },
  {
    name: "Capacitive Reactance",
    formula: "Xc = 1 / (2πfC)",
    note: "Reactance drops as frequency increases — this is why capacitors pass AC but block DC.",
  },
  {
    name: "Inductive Reactance",
    formula: "XL = 2πfL",
    note: "Reactance rises with frequency — the opposite behavior of a capacitor.",
  },
  {
    name: "RC Time Constant",
    formula: "τ = R × C",
    note: "Time for a charging/discharging RC circuit to reach ~63% of its final value.",
  },
];
