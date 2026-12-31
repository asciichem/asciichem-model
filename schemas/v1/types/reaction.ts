// Generated from schemas/v1/reaction.yaml — do not edit; regenerate.
export interface Reaction {
  readonly type: "reaction";
  readonly reactants: string[];
  readonly products: string[];
  readonly arrow?: "forward" | "reverse" | "equilibrium" | "resonance" | "donation" | "removal";
  readonly conditions?: {
    above?: string;
    below?: string;
  };
}
