// Generated from schemas/v1/peptide.yaml — do not edit; regenerate.
export interface Peptide {
  readonly type: "peptide";
  readonly name?: string;
  readonly direction: "N->C" | "C->N";
  readonly N?: string;
  readonly C?: string;
  readonly residues: {
    code: string;
    modification?: string;
  }[];
}
