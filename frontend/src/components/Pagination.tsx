interface PaginationProps {
  page: number
  totalPages: number
  first: boolean
  last: boolean
  onPageChange: (page: number) => void
}

export default function Pagination({ page, totalPages, first, last, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-between mt-4">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={first}
        className="px-3 py-1 rounded border bg-white disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Previous
      </button>
      <span className="text-sm text-gray-600">
        Page {page + 1} of {totalPages}
      </span>
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={last}
        className="px-3 py-1 rounded border bg-white disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Next
      </button>
    </div>
  )
}
