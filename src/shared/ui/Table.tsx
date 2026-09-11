import type { ReactNode } from 'react'

interface Column<T> {
  header: string
  key: string
  render: (item: T) => ReactNode
}

interface TableProps<T> {
  columns: Column<T>[]
  data: T[]
}

export const Table = <T,>({ columns, data }: TableProps<T>) => (
  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
    <table className="min-w-full text-left text-sm">
      <thead className="bg-slate-50 text-slate-500">
        <tr>
          {columns.map((column) => (
            <th className="px-4 py-3 font-medium" key={column.key}>
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((item, rowIndex) => (
          <tr className="border-t border-slate-200" key={rowIndex}>
            {columns.map((column) => (
              <td className="px-4 py-3 text-slate-700" key={column.key}>
                {column.render(item)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
