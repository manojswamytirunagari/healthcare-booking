import React from 'react';

type Props = {
  total: number;
  perPage: number;
  current: number;
  onPageChange: (page: number) => void;
};

export default function Pagination({ total, perPage, current, onPageChange }: Props) {
  const totalPages = Math.ceil(total / perPage);
  if (totalPages <= 1) return null;

  return (
    <div className="mt-4 flex justify-center space-x-2">
      {Array.from({ length: totalPages }).map((_, i) => (
        <button
          key={i}
          onClick={() => onPageChange(i + 1)}
          className={`px-3 py-1 rounded border ${
            current === i + 1 ? 'bg-blue-500 text-white' : 'hover:bg-gray-100'
          }`}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
