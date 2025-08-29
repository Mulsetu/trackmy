import React from 'react';
import { ChevronRight } from 'lucide-react';

interface Column {
  key: string;
  label: string;
  render?: (value: any, row: any) => React.ReactNode;
  mobilePriority?: boolean;
}

interface MobileTableProps {
  columns: Column[];
  data: any[];
  onRowClick?: (row: any) => void;
  className?: string;
  emptyMessage?: string;
}

const MobileTable: React.FC<MobileTableProps> = ({
  columns,
  data,
  onRowClick,
  className = '',
  emptyMessage = 'No data available'
}) => {
  const mobileColumns = columns.filter(col => col.mobilePriority !== false);

  if (data.length === 0) {
    return (
      <div className={`text-center py-8 text-slate-500 ${className}`}>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-slate-200">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="text-left py-3 px-4 text-sm font-medium text-slate-700 bg-slate-50"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr
                key={index}
                className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${
                  onRowClick ? 'cursor-pointer' : ''
                }`}
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((column) => (
                  <td key={column.key} className="py-3 px-4 text-sm text-slate-900">
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-3">
        {data.map((row, index) => (
          <div
            key={index}
            className={`bg-white border border-slate-200 rounded-lg p-4 ${
              onRowClick ? 'cursor-pointer hover:shadow-md transition-shadow' : ''
            }`}
            onClick={() => onRowClick?.(row)}
          >
            <div className="space-y-2">
              {mobileColumns.map((column) => (
                <div key={column.key} className="flex justify-between items-start">
                  <span className="text-sm font-medium text-slate-600 min-w-[80px]">
                    {column.label}:
                  </span>
                  <div className="text-sm text-slate-900 text-right flex-1 ml-2">
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </div>
                </div>
              ))}
            </div>
            {onRowClick && (
              <div className="mt-3 pt-3 border-t border-slate-100 flex justify-end">
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MobileTable;
