import type { RowData } from "@tanstack/react-table";

declare module "@tanstack/react-table" {
  // Type parameter names must match the library declaration being merged.
  interface ColumnMeta<TData extends RowData, TValue> {
    className?: string;
  }
}
