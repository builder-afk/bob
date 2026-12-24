import type { ReactNode } from "react";
import { SUPPLIERS } from "@/lib/procurement/data";

/** Built ahead of time, one page per supplier. */
export const generateStaticParams = () => SUPPLIERS.map(({ id }) => ({ id }));
export const dynamicParams = false; // Any other address is a 404

export default function SupplierLayout({ children }: { children: ReactNode }) {
  return children;
}
