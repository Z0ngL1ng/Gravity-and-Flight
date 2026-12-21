// Harbor results from Tables 1 and 2 of https://arxiv.org/abs/2611.16408.
// Scores follow the order of the six evaluation sets below.
window.GF_RESEARCH = {
  benchmarks: [
    { id: "harboreval", label: "HarborEval" },
    { id: "vrsbench", label: "VRSBench" },
    { id: "rsvqa", label: "RSVQA" },
    { id: "openeval", label: "OpenEval" },
    { id: "omniearth", label: "OmniEarth" },
    { id: "vlrsbench", label: "VLRS-Bench" },
  ],
  // The chart shows EoT-SFT in the Overall view.
  models: [
    {
      id: "base",
      label: "Qwen3.5-4B Base",
      shortLabel: "Base",
      scores: [73.15, 37.21, 58.69, 67.34, 80.39, 39.39],
      overall: 59.36,
    },
    {
      id: "stage1",
      label: "EoT-SFT · Stage 1",
      shortLabel: "Stage 1",
      scores: null,
      overall: 64.56,
    },
    {
      id: "rs-eot",
      label: "RS-EoT · 7B",
      shortLabel: "RS-EoT",
      scores: [74.54, 31.86, 63.98, 58.19, 67.34, 41.67],
      overall: 56.26,
    },
    {
      id: "rsthinker",
      label: "RSThinker · 9B",
      shortLabel: "RSThinker",
      scores: [69.06, 67.67, 50.07, 42.53, 66.33, 34.47],
      overall: 55.02,
    },
    {
      id: "gf",
      label: "Gravity & Flight · 4B",
      shortLabel: "G&F",
      scores: [82.57, 54.19, 67.18, 82.07, 80.99, 47.73],
      overall: 69.12,
    },
  ],
  ablations: [
    { id: "without-gravity", overall: 66.32 },
    { id: "without-flight", overall: 65.11 },
  ],
};
