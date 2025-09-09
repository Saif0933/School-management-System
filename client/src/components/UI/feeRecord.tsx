import axios from 'axios';
import React, { useEffect } from 'react';
import { FeeRecord } from '../../types';

interface Column {
  key: string;
  label: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface TableProps {
  columns: Column[];
  data?: any[]; // optional, because we fetch inside
  onRowClick?: (row: any) => void;
}

export const FeeRecordTable: React.FC<TableProps> = ({ columns, onRowClick }) => {
  const [feeRecords, setFeeRecords] = React.useState<FeeRecord[]>([]);

  const fetchFeeRecords = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/fees");
      console.log("fee", res.data);
      setFeeRecords(res.data.data); // ✅ match API response
    } catch (err) {
      console.error("Failed to fetch fee records", err);
      setFeeRecords([]);
    }
  };

  useEffect(() => {
    fetchFeeRecords();
  }, []);

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            {columns.map((column) => (
              <th
                key={column.key}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {feeRecords.length > 0 ? (
            feeRecords.map((row, index) => (
              <tr
                key={row._id || `${row.studentId}-${index}`}  // ✅ FIX: unique key
                onClick={() => onRowClick?.(row)}
                className={`hover:bg-gray-50 transition-colors ${onRowClick ? 'cursor-pointer' : ''}`}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {column.render
                      ? column.render(row[column.key], row)
                      : row[column.key] ?? "—"}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="text-center py-8 text-gray-500">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
