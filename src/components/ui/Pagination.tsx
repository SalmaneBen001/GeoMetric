import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

interface PaginationProps {
  pagesNumber: number;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
}

export default function Pagination({
  pagesNumber,
  currentPage,
  setCurrentPage,
}: PaginationProps) {
  if (pagesNumber <= 0) return null;

  const activePage = Math.min(Math.max(currentPage, 1), pagesNumber);
  const visiblePageCount = Math.min(3, pagesNumber);
  const firstVisiblePage = Math.max(
    1,
    Math.min(activePage - 1, pagesNumber - visiblePageCount + 1),
  );
  const visiblePages = Array.from(
    { length: visiblePageCount },
    (_, index) => firstVisiblePage + index,
  );
  const pageButtonClass =
    "flex h-10 min-w-10 items-center justify-center rounded-full border px-2 text-sm font-semibold shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-default";
  const iconButtonClass =
    "flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-2"
    >
      <button
        type="button"
        aria-label="Go to first page"
        onClick={() => setCurrentPage(1)}
        disabled={activePage === 1}
        className={iconButtonClass}
      >
        <ChevronsLeft className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Go to previous page"
        onClick={() => setCurrentPage(activePage - 1)}
        disabled={activePage === 1}
        className={iconButtonClass}
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>

      {visiblePages.map((page) => (
        <button
          key={page}
          type="button"
          aria-label={`Go to page ${page}`}
          aria-current={page === activePage ? "page" : undefined}
          onClick={() => setCurrentPage(page)}
          disabled={page === activePage}
          className={`${pageButtonClass} ${
            page === activePage
              ? "border-brand bg-brand text-white shadow-md hover:bg-brand"
              : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        aria-label="Go to next page"
        onClick={() => setCurrentPage(activePage + 1)}
        disabled={activePage === pagesNumber}
        className={iconButtonClass}
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Go to last page"
        onClick={() => setCurrentPage(pagesNumber)}
        disabled={activePage === pagesNumber}
        className={iconButtonClass}
      >
        <ChevronsRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
