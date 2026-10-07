import React from 'react';

interface Column<T> {
  Header: string;
  accessor: keyof T;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
}

export function Table<T>({ data, columns }: TableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-700 bg-gray-900">
      <table className="min-w-full text-left text-sm text-gray-200">
        <thead className="bg-gray-800 text-gray-300">
          <tr>
            {columns.map((column) => (
              <th key={String(column.accessor)} className="px-4 py-3 font-medium">
                {column.Header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-gray-700">
              {columns.map((column) => (
                <td key={String(column.accessor)} className="px-4 py-3">
                  {String((row as any)[column.accessor] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
