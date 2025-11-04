import { ChevronLeft, ChevronRight } from "lucide-react";
import type { FC } from "react";

type Props = {
  page: number;
  total: number;
  onChange: (page: number) => void;
  className?: string;
};

export const Pagination: FC<Props> = ({
  page,
  total,
  onChange,
  className = "",
}) => {
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  const canPrev = page > 1;
  const canNext = page < total;

  return (
    <nav
      className={`flex items-center justify-center gap-1 ${className}`}
      aria-label="Pagination"
    >
      <button
        disabled={!canPrev}
        onClick={() => canPrev && onChange(page - 1)}
        className="inline-flex h-9 items-center gap-1 rounded-full border border-gray-200 bg-white px-3 text-sm disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" /> Prev
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          aria-current={p === page}
          className={`h-9 w-9 rounded-full text-sm font-semibold ring-1 ring-gray-200 transition ${
            p === page
              ? "bg-linear-to-r from-blue-600 to-blue-700 text-white shadow"
              : "bg-white hover:bg-gray-50"
          }`}
        >
          {p}
        </button>
      ))}
      <button
        disabled={!canNext}
        onClick={() => canNext && onChange(page + 1)}
        className="inline-flex h-9 items-center gap-1 rounded-full border border-gray-200 bg-white px-3 text-sm disabled:opacity-40"
      >
        Next <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
};
