import useTheme from "@/context/ThemeContext";
import type { TableProps } from "@/types/table.types";

export default function Table<T>({
  columns,
  data,
  striped = true,
}: TableProps<T>) {
  const { theme, colors } = useTheme();
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", borderRadius: "8px", overflow: "hidden" }}>
      <thead>
        <tr style={{ backgroundColor: colors[theme]["primary"] }}>
          {columns.map((column) => (
            <th
              key={String(column.key)}
              className="py-5 px-2 lg:px-4  text-[clamp(.9rem,4vw,1.05rem)] lg:text-lg leading-[normal]"
              style={{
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
                striped && rowIndex % 2 !== 0
                  ? `hsl(from ${colors[theme]["primary"]} h s l / .6)`
                  : colors[theme]["secondary"],
              borderBottom: "1px solid #ddd",
            }}
          >
            {columns.map((column) => (
              <td
                key={String(column.key)}
                className="lg:py-3 lg:px-4 p-2 text-center text-[clamp(.7rem,4vw,.9rem)] lg:text-sm leading-[normal]"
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
