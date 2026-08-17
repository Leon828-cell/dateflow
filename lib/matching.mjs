const points = { like: 2, neutral: 1, dislike: 0 };

export function calculateMatchScores(optionIds, voteRows, participantCount = 2) {
  return optionIds.map((optionId) => {
    const values = voteRows.filter((vote) => vote.optionId === optionId).map((vote) => vote.value);
    return {
      optionId,
      score: values.reduce((sum, value) => sum + (points[value] ?? 0), 0),
      perfect: values.length === participantCount && values.every((value) => value === "like"),
      values,
    };
  }).sort((a, b) => Number(b.perfect) - Number(a.perfect) || b.score - a.score);
}
