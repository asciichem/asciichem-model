// Union of every node type in the v1 model.
export type Node =
  | Adduct
  | Atom
  | Bond
  | Calculation
  | Cell
  | Crystal
  | ElectronConfiguration
  | Electron
  | EmbeddedMath
  | Formula
  | Group
  | Identifier
  | Mechanism
  | Molecule
  | Name
  | NucleicAcid
  | Peptide
  | Polymer
  | Provenance
  | ReactionCascade
  | Reaction
  | Spectrum
  | SubstanceRecord
  | Text
  | ZMatrix;
