// Generated from schemas/v1/reaction.yaml — do not edit; regenerate.
export interface Reaction {
  readonly type: "reaction";
  readonly reactants: (Electron | Molecule)[];
  readonly products: (Electron | Molecule)[];
  readonly arrow?: "forward" | "reverse" | "equilibrium" | "resonance" | "donation" | "removal";
  readonly conditions?: {
    above?: string;
    below?: string;
  };
}
