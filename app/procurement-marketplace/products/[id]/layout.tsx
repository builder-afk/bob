import type { ReactNode } from "react";
import { PRODUCTS } from "@/lib/procurement/data";

/** Built ahead of time, one page per product. */
export const generateStaticParams = () => PRODUCTS.map(({ id }) => ({ id }));
export const dynamicParams = false; // Any other address is a 404

export default function ProductLayout({ children }: { children: ReactNode }) {
  return children;
}
