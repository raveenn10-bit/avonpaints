export interface CardColour {
  id: string;
  name: string;
  code: string;
  hex: string;
  range: string;
  family: string;
}

export const COLOUR_FAMILIES = [
  "Whites & Off-Whites",
  "Yellows & Creams",
  "Oranges & Peaches",
  "Reds & Pinks",
  "Purples & Lilacs",
  "Blues",
  "Greens",
  "Browns & Earths",
  "Greys & Darks",
] as const;
