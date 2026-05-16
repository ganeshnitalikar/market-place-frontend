import clsx from 'clsx';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = [];
  const delta = 2;

  for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
    pages.push(i);
  }
  if (currentPage - delta > 2) pages.unshift('...');
  if (currentPage + delta < totalPages - 1) pages.push('...');
  pages.unshift(1);
  if (totalPages > 1) pages.push(totalPages);

  const pageBtn = (active, disabled = false) =>
    clsx(
      'inline-flex items-center justify-center min-w-[36px] h-9 px-3 rounded-xl text-sm font-semibold transition-all duration-150',
      active
        ? 'bg-primary-600 text-white shadow-sm shadow-primary-200'
        : disabled
        ? 'text-gray-300 cursor-not-allowed'
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
    );

  return (
    <div className="flex items-center justify-center gap-1">
      <button
        className={clsx(
          'inline-flex items-center gap-1.5 px-3 h-9 rounded-xl text-sm font-semibold transition-all duration-150',
          currentPage === 1
            ? 'text-gray-300 cursor-not-allowed'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        )}
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Prev
      </button>

      {pages.map((p, i) =>
        p === '...' ? (
          <span key={`e-${i}`} className="inline-flex items-center justify-center w-9 h-9 text-gray-400 text-sm">
            ···
          </span>
        ) : (
          <button
            key={p}
            className={pageBtn(p === currentPage)}
            onClick={() => p !== currentPage && onPageChange(p)}
          >
            {p}
          </button>
        )
      )}

      <button
        className={clsx(
          'inline-flex items-center gap-1.5 px-3 h-9 rounded-xl text-sm font-semibold transition-all duration-150',
          currentPage === totalPages
            ? 'text-gray-300 cursor-not-allowed'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        )}
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
};

export default Pagination;
