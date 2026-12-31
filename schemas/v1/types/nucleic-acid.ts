// Generated from schemas/v1/nucleic-acid.yaml — do not edit; regenerate.
export interface NucleicAcid {
  readonly type: "nucleic-acid";
  readonly name?: string;
  readonly kind: "DNA" | "RNA";
  readonly direction: "5->3" | "3->5";
  readonly N?: string;
  readonly C?: string;
  readonly bases: {
    code: string;
    modification?: string;
  }[];
}
