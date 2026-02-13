
export const ProbabilityFunction = {
  CombinedWith: 1,
  Either: 2,
} as const;

export type ProbabilityFunction = typeof ProbabilityFunction[keyof typeof ProbabilityFunction];

export interface ProbabilityRequest {
  probabilityA: number;
  probabilityB: number;
  function: ProbabilityFunction;
}
