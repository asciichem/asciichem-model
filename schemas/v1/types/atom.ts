// Generated from schemas/v1/atom.yaml — do not edit; regenerate.
export interface Atom {
  readonly type: "atom";
  readonly element: string;
  readonly isotope?: string;
  readonly atomicNumber?: string;
  readonly charge?: string;
  readonly subscript?: string;
  readonly oxidationState?: string;
  readonly lonePairs?: number;
  readonly radicalElectrons?: number;
  readonly ringClosures?: string;
  readonly aromatic?: boolean;
  readonly hydrogens?: number;
  readonly chirality?: "TH1" | "TH2";
  readonly atomMap?: string;
}
