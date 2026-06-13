import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Inventory pagination">
      <PageButton
        label="Previous page"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft size={18} />
      </PageButton>

      {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
        <PageButton
          key={page}
          label={`Page ${page}`}
          active={currentPage === page}
          onClick={() => onPageChange(page)}
        >
          {page}
        </PageButton>
      ))}

      <PageButton
        label="Next page"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <ChevronRight size={18} />
      </PageButton>
    </nav>
  );
}

function PageButton({ active, label, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={`grid h-10 min-w-10 place-items-center rounded-lg border px-3 text-sm font-bold transition ${
        active
          ? "border-primary bg-primary text-white"
          : "border-slate-200 bg-white text-slate-600 hover:border-amber-400 hover:text-amber-700 disabled:cursor-not-allowed disabled:opacity-40"
      }`}
      {...props}
    >
      {children}
    </button>
  );
}
