import { Button } from "@/components/ui/button";

export function PaginationControls({ currentPage, totalPages, totalItems, onPageChange }) {
  if (!totalPages || totalPages <= 1) {
    return totalItems !== undefined ? (
      <p className="text-sm text-muted-foreground">Total: {totalItems}</p>
    ) : null;
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
      <p className="text-sm text-muted-foreground">
        Page {currentPage} of {totalPages} {totalItems !== undefined ? `(${totalItems} total)` : ""}
      </p>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
