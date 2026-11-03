import { flexRender, RowData, Table as TableType } from "@tanstack/react-table";
import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

import {
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui";

interface CommonTableProps<T extends RowData> {
  table: TableType<T>;
  isLoading?: boolean;
  skeletonRowCount?: number;
  errorMessage?: ReactNode;
  emptyMessage?: ReactNode;
  headClassName?: string;
}

export function CommonTable<T extends RowData>({
  table,
  isLoading = false,
  skeletonRowCount = 3,
  errorMessage,
  emptyMessage = "No results",
  headClassName,
}: CommonTableProps<T>) {
  const columns = table.getVisibleLeafColumns();
  const rows = table.getRowModel().rows;

  return (
    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id} className="border-t-0">
            {headerGroup.headers.map((header) => (
              <TableHead key={header.id} className={headClassName}>
                {header.isPlaceholder
                  ? null
                  : flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {isLoading ? (
          Array.from({ length: skeletonRowCount }, (_, index) => (
            <TableRow key={index}>
              {columns.map((column) => (
                <TableCell key={column.id}>
                  <Skeleton className="h-4 w-20" />
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : errorMessage || rows.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={columns.length}
              className="h-24 text-center text-body-md"
            >
              {errorMessage ? (
                <TableError message={errorMessage} />
              ) : (
                emptyMessage
              )}
            </TableCell>
          </TableRow>
        ) : (
          rows.map((row) => (
            <TableRow key={row.id} className="text-muted-foreground">
              {row.getVisibleCells().map((cell) => (
                <TableCell
                  key={cell.id}
                  className={cell.column.columnDef.meta?.className}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}

interface TableErrorProps {
  message: ReactNode;
}

function TableError({ message }: TableErrorProps) {
  return (
    <div role="alert" className="flex items-center justify-center gap-2">
      <TriangleAlert size={20} aria-hidden="true" /> {message}
    </div>
  );
}
