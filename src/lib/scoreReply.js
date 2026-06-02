// Lightweight, offline heuristic to give a trainee feedback on their draft.
// It is intentionally simple and transparent — it rewards covering the key
// points (keywords), writing enough substance, and an empathetic opener,
// and warns about known pitfalls.

const empathyCues = [
  "sorry",
  "understand",
  "apologi",
  "frustrat",
  "happy to help",
  "i can imagine",
  "thanks for",
  "thank you for",
  "i'm here",
];

export function scoreReply(draft, ticket) {
  const text = (draft || "").toLowerCase();
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  const matchedKeywords = ticket.keywords.filter((k) =>
    text.includes(k.toLowerCase())
  );
  const keywordScore =
    ticket.keywords.length === 0
      ? 1
      : matchedKeywords.length / ticket.keywords.length;

  const hasEmpathy = empathyCues.some((c) => text.includes(c));

  const triggeredPitfalls = (ticket.pitfalls || []).filter((p) => {
    // Pitfalls are conceptual; match a representative token.
    const token = p.split(" ")[0];
    return text.includes(token.toLowerCase());
  });

  // Length component: full credit around the model answer's length.
  const lengthScore = Math.min(1, wordCount / 60);

  let raw =
    keywordScore * 0.55 + (hasEmpathy ? 0.25 : 0) + lengthScore * 0.2;
  // Pitfalls only lightly penalize, since token matching is fuzzy.
  raw -= triggeredPitfalls.length * 0.05;
  raw = Math.max(0, Math.min(1, raw));

  const score = Math.round(raw * 100);

  const feedback = [];
  if (hasEmpathy) {
    feedback.push({ kind: "good", text: "You acknowledged the customer — great empathy." });
  } else {
    feedback.push({
      kind: "warn",
      text: "Try opening by acknowledging the customer's situation before the fix.",
    });
  }

  if (matchedKeywords.length) {
    feedback.push({
      kind: "good",
      text: `Covered key points: ${matchedKeywords.join(", ")}.`,
    });
  }
  const missed = ticket.keywords.filter((k) => !matchedKeywords.includes(k));
  if (missed.length) {
    feedback.push({
      kind: "warn",
      text: `Consider also addressing: ${missed.join(", ")}.`,
    });
  }

  if (wordCount < 30) {
    feedback.push({
      kind: "warn",
      text: "Your reply is quite short — customers value a clear, complete answer.",
    });
  }

  return { score, feedback, matchedKeywords, missed, hasEmpathy };
}
