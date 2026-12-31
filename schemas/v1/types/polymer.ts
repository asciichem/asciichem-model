// Generated from schemas/v1/polymer.yaml — do not edit; regenerate.
export interface Polymer {
  readonly type: "polymer";
  readonly name?: string;
  readonly params?: {
    n?: string;
    head?: string;
    tail?: string;
    dispersity?: string;
    tacticity?: string;
    type?: string;
    ratio?: string;
  };
  readonly blocks: {
    name?: string;
    count?: string;
    nodes: (Molecule | Atom | Bond | Group)[];
  }[];
}
