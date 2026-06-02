// Score a spoken reply against a call scenario.
// Pass = the trainee mentioned every required point and said enough words.

export function scoreCall(transcript, scenario) {
  const text = (transcript || "").toLowerCase();
  const words = text.trim().split(/\s+/).filter(Boolean);

  const hit = (phrase) => text.includes(phrase.toLowerCase());

  const requiredHits = scenario.mustInclude.filter(hit);
  const niceHits = (scenario.niceToHave || []).filter(hit);

  const allRequired = requiredHits.length === scenario.mustInclude.length;
  const enoughWords = words.length >= 8;
  const passed = allRequired && enoughWords;

  // 0–100: required points are weighted heavily, niceties + length add polish.
  const reqRatio =
    scenario.mustInclude.length === 0
      ? 1
      : requiredHits.length / scenario.mustInclude.length;
  const niceRatio =
    !scenario.niceToHave || scenario.niceToHave.length === 0
      ? 1
      : niceHits.length / scenario.niceToHave.length;
  const lengthRatio = Math.min(1, words.length / 18);

  const score = Math.round(
    Math.min(100, reqRatio * 70 + niceRatio * 20 + lengthRatio * 10)
  );

  const missingRequired = scenario.mustInclude.filter((p) => !hit(p));

  return {
    passed,
    score,
    requiredHits,
    niceHits,
    missingRequired,
    enoughWords,
    wordCount: words.length,
  };
}
