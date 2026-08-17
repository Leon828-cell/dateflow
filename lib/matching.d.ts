export type MatchVote = { optionId: string; value: string };
export type MatchScore = { optionId: string; score: number; perfect: boolean; values: string[] };
export function calculateMatchScores(optionIds: string[], voteRows: MatchVote[], participantCount?: number): MatchScore[];
