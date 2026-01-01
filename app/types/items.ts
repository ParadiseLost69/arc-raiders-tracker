export type BreakdownCategory =
  | "Metal Parts"
  | "Fabric"
  | "Plastic Parts"
  | "Chemicals"
  | "Rubber Parts"
  | "Assorted seeds";

export interface Breakdown {
  category: BreakdownCategory;
  amount: number;
}

export interface Item {
  id: string;
  name: string;
  description?: string;
  breakdowns: Breakdown[];
  image?: string; // optional image URL or local path
}
