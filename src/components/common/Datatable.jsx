import { cn } from "@/lib/utils";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import React from "react";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import TablePagination from "./TablePagination";
import Loading from "./Loading";

const Datatable = ({ data, columns, pagination = true, loading = false }) => {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });
  return (
    <div className="h-full shadow-shadow1 rounded-[24px] bg-white overflow-hidden flex flex-col">
      <ScrollArea className={cn("flex-1 overflow-auto")}>
        <Table className="relative">
          <TableHeader className="[&_tr]:border-b-0 bg-light-white z-50 sticky top-0">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                className="border-b-[0px] rounded-[12px] py-3 sm:py-6 flex items-center  shadow-none"
                key={headerGroup.id}
              >
                {headerGroup.headers.map((header) => {
                  const meta = header.column.columnDef.meta;
                  return (
                    <TableHead
                      style={{
                        ...(!header.getSize() || header.getSize() == 150
                          ? { width: "100%" }
                          : { minWidth: header.getSize() + "px" }),
                        ...{
                          justifyContent: meta?.align ?? "start",
                        },
                      }}
                      className={cn(
                        "px-[14px] h-auto bg-transparent text-[#404040] rounded-[12px]  font-semibold text-[15px] sm:text-[18px] flex items-center",
                      )}
                      key={header.id}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow className="h-[60vh] flex flex-col justify-center items-center">
                <Loading />
              </TableRow>
            ) : table.getRowModel()?.rows?.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  className="border-basic hover:bg-transparent flex items-center justify-between"
                  key={row.id}
                >
                  {row.getVisibleCells().map((cell) => {
                    const meta = cell.column.columnDef.meta;
                    return (
                      <TableCell
                        style={{
                          ...(!cell.column?.getSize() ||
                          cell.column?.getSize() == 150
                            ? { width: "100%" }
                            : { minWidth: cell.column?.getSize() + "px" }),
                          ...{
                            justifyContent: meta?.align ?? "start",
                          },
                        }}
                        className={cn(
                          "flex items-center text-black text-base font-normal sm:text-lg break-words py-5 px-[14px]",
                          meta?.align ?? "start",
                        )}
                        key={cell.id}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow className="h-[60vh] flex flex-col justify-center items-center">
                <h2 className="text-black text-2xl font-semibold text-center">
                  Data Not found
                </h2>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
      {pagination && data.length > 0 && <TablePagination count={data.length} />}
    </div>
  );
};

export default Datatable;
