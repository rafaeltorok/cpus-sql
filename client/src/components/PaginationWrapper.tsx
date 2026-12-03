import { Pagination } from "@mui/material";
import { useSearchParams } from "react-router";
import useCpuContext from "../hooks/useCpuContext";

// TypeScript types
import type { ChangeEvent } from "react";

export default function PaginationWrapper() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { uiState } = useCpuContext();

  // Handles inserting the current page number into the URL
  const handlePageChange = (_event: ChangeEvent<unknown>, page: number) => {
    // Get the current cards per page value if available
    const limit = searchParams.get("limit") || "8";

    // Get the current search term, if available
    const search =  searchParams.get("search") || "";

    setSearchParams({ page: String(page), limit, search });
  };

  return (
    <footer className="footer">
      <Pagination
        count={uiState.totalPages}
        page={Number(searchParams.get("page")) || 1}
        shape="rounded"
        color="primary"
        showFirstButton
        showLastButton
        siblingCount={0}
        onChange={handlePageChange}
        sx={{
          "& .MuiPaginationItem-root": {
            color: "#fff",
          },
        }}
      />
    </footer>
  );
}
