window.META = {
  course: "21MEO102T", name: "Reverse Engineering and 3D Printing",
  papers: [
    { code: "N24", label: "Nov 2024", file: "28.11.2024 AN" },
    { code: "J25", label: "Jul 2025", file: "14.07.2025 AN" },
    { code: "N25", label: "Nov 2025", file: "17.11.2025 AN" },
    { code: "M26", label: "May 2026", file: "11.05.2026 FN" }
  ],
  pattern: [
    ["Part A", "20 MCQs × 1 mark = 20", "All units; ~8 from Unit 1, rest spread (OMR, first 40 minutes)"],
    ["Part B", "5 questions × 8 marks = 40", "One either/or question per unit – Q21 = Unit 1 … Q25 = Unit 5"],
    ["Part C", "1 of 2 × 15 marks = 15", "Mostly a Unit 5 process (SLS / LOM / FDM) or a case-study / RE-operation answer"]
  ],
  // [topic, unit, N24, J25, N25, M26, how-to-prepare]
  matrix: [
    ["Selection process & criteria of RE systems", 3, 1, 1, 1, 1, "8-mark"],
    ["Generic RE process / scanner pipeline", 1, 1, 1, 1, 1, "8-mark"],
    ["Forward vs reverse engineering", 1, 1, 0, 1, 1, "8-mark"],
    ["Classification of measuring devices (contact/non-contact)", 2, 1, 1, 1, 0, "8 + 15-mark"],
    ["Legal aspects of RE", 4, 1, 0, 1, 1, "8-mark"],
    ["Biomedical / implants / prosthetics (+case study)", 4, 1, 1, 1, 0, "8 + 15-mark"],
    ["RE software classification", 2, 0, 0, 1, 1, "8-mark"],
    ["RE ↔ Rapid prototyping relationship", 4, 1, 0, 1, 0, "8-mark"],
    ["RE in automotive / aerospace industry", 4, 0, 1, 1, 1, "8-mark"],
    ["Structured light / optical techniques / TOF", 1, 0, 1, 0, 1, "8-mark"],
    ["Post-processing of captured data", 3, 0, 1, 0, 0, "8 + 15-mark"],
    ["RP basics / classification / techniques", 5, 1, 1, 1, 0, "8-mark"],
    ["SLS", 5, 0, 0, 1, 1, "15-mark"],
    ["LOM", 5, 0, 1, 0, 1, "15-mark"],
    ["FDM", 5, 1, 0, 0, 1, "15 / 8-mark"],
    ["MJM / PLT / LENS (one each)", 5, 1, 0, 1, 0, "8-mark"],
    ["Fundamental RE operations", 2, 0, 0, 0, 1, "15-mark"],
    ["CT / MRI reconstruction, Faro-arm case", 2, 0, 0, 0, 1, "8-mark"],
    ["Transitive techniques", 2, 1, 0, 0, 0, "8-mark"]
  ]
};
