export type PhotoRole = "part" | "reference";

export type CatalogStatus = "skeleton" | "dossier";

export type PartPhoto = {
  src: string;
  alt: string;
  role: PhotoRole;
};

export type PartLink = {
  label: string;
  href: string;
};

/** Identity of a slot. The rest of the record is whatever the archive brought. */
export type PartRecord = {
  id: string;
  catalogNumber: string;
  quantity: number | null;
  quantityNote: string;
  status: CatalogStatus;
  updatedAt: string;
  title: string;
  summary: string;
  body: string;
  photos: PartPhoto[];
  links: PartLink[];
  /** Untyped archive body. Absent until a dossier puts its own structure here. */
  payload?: unknown;
};