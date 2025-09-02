"use client";
import React from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import type { FormResponse } from "@/types/formResponses";
import { getAnswer } from "@/types/formResponses";
import {
  Card,
  Input,
  Tag,
  Space,
  Switch,
  Typography,
  Pagination,
  Button,
} from "antd";

const { Text } = Typography;

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function FormResponsesTable({ data }: { data: FormResponse[] }) {
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "created_at", desc: true },
  ]);
  const [pageIndex, setPageIndex] = React.useState(0);
  const [pageSize, setPageSize] = React.useState(10);

  const columns = React.useMemo<ColumnDef<FormResponse>[]>(
    () => [
      {
        header: "Name",
        accessorFn: (row) => getAnswer(row, "name"),
        id: "name",
        cell: (info) => <Text strong>{info.getValue() as string}</Text>,
      },
      {
        header: "Email",
        accessorFn: (row) => getAnswer(row, "email"),
        id: "email",
      },
      {
        header: "Phone",
        accessorFn: (row) =>
          `${getAnswer(row, "country_code")} ${getAnswer(row, "phone")}`.trim(),
        id: "phone",
      },
      {
        header: "Country",
        accessorFn: (row) => getAnswer(row, "country"),
        id: "country",
      },
      {
        header: "Age",
        accessorFn: (row) => getAnswer(row, "العمر"),
        id: "age",
      },
      //   {
      //     header: "Zoom",
      //     accessorKey: "has_attended_zoom",
      //     id: "has_attended_zoom",
      //     cell: ({ getValue }) =>
      //       getValue<boolean>() ? (
      //         <Tag color="green">Attended</Tag>
      //       ) : (
      //         <Tag color="red">No</Tag>
      //       ),
      //   },
      //   {
      //     header: "Created",
      //     accessorKey: "created_at",
      //     id: "created_at",
      //     cell: ({ getValue }) => (
      //       <Text type="secondary">{formatDate(getValue<string>())}</Text>
      //     ),
      //   },
      //   {
      //     header: "Actions",
      //     id: "actions",
      //     cell: ({ row }) => (
      //       <Space>
      //         <Button
      //           size="small"
      //           onClick={() => console.log("View", row.original)}
      //         >
      //           View
      //         </Button>
      //         <Button
      //           size="small"
      //           type="primary"
      //           ghost
      //           onClick={() => console.log("Mark attended", row.original.id)}
      //         >
      //           Mark attended
      //         </Button>
      //       </Space>
      //     ),
      //   },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter, pagination: { pageIndex, pageSize } },
    onSortingChange: setSorting,
    globalFilterFn: (row, _colId, filterValue) => {
      if (!filterValue) return true;
      const v = String(filterValue).toLowerCase();
      const hay = [
        getAnswer(row.original, "name"),
        getAnswer(row.original, "email"),
        getAnswer(row.original, "phone"),
        getAnswer(row.original, "country"),
        row.original.id,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(v);
    },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const pageRows = table.getRowModel().rows;
  const total = data.length;

  return (
    <Card>
      <Space direction="vertical" size="middle" style={{ width: "100%" }}>
        {/* Search Input */}
        <Input
          placeholder="Search responses..."
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          style={{ maxWidth: 300 }}
        />

        {/* Table */}
        <div style={{ overflowX: "auto" }}>
          <table className="w-full">
            <thead>
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((h) => (
                    <th
                      key={h.id}
                      style={{
                        padding: "10px",
                        textAlign: "left",
                        background: "#fafafa",
                        borderBottom: "1px solid #f0f0f0",
                      }}
                    >
                      {h.isPlaceholder ? null : (
                        <div
                          style={{
                            cursor: h.column.getCanSort()
                              ? "pointer"
                              : "default",
                          }}
                          onClick={h.column.getToggleSortingHandler()}
                        >
                          {flexRender(
                            h.column.columnDef.header,
                            h.getContext()
                          )}
                          {h.column.getIsSorted() === "asc"
                            ? " ▲"
                            : h.column.getIsSorted() === "desc"
                            ? " ▼"
                            : ""}
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    style={{ padding: 16, textAlign: "center" }}
                  >
                    <Text type="secondary">No data</Text>
                  </td>
                </tr>
              ) : (
                pageRows.map((r) => (
                  <tr key={r.id}>
                    {r.getVisibleCells().map((c) => (
                      <td
                        key={c.id}
                        style={{
                          padding: "10px",
                          borderBottom: "1px solid #f0f0f0",
                        }}
                      >
                        {flexRender(c.column.columnDef.cell, c.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <Pagination
          current={pageIndex + 1}
          pageSize={pageSize}
          total={total}
          showSizeChanger
          onChange={(p, ps) => {
            setPageIndex(p - 1);
            setPageSize(ps || pageSize);
          }}
          showTotal={(t) => `Total ${t} items`}
        />
      </Space>
    </Card>
  );
}
