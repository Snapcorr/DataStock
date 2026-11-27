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

export type PartRecord = {
  id: string;
  catalogNumber: string;
  quantity: number | null;
  quantityNote: string;
  status: CatalogStatus;
  title: string;
  summary: string;
  body: string;
  photos: PartPhoto[];
  links: PartLink[];
  updatedAt: string;
};
