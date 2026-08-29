import type { TableProps } from "@/types/table.types";

export default function Table<T>({
  columns,
  data,
  striped = false,
}: TableProps<T>) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ backgroundColor: "#f5f5f5" }}>
          {columns.map((column) => (
            <th
              key={String(column.key)}
              style={{
                padding: "12px 16px",
                textAlign: "left",
                borderBottom: "1px solid #ddd",
                fontWeight: "600",
              }}
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr
            key={rowIndex}
            style={{
              backgroundColor:
                striped && rowIndex % 2 !== 0 ? "#f5f5f5" : "white",
              borderBottom: "1px solid #ddd",
            }}
          >
            {columns.map((column) => (
              <td
                key={String(column.key)}
                style={{
                  padding: "12px 16px",
                  textAlign: "left",
                }}
              >
                {String(row[column.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
