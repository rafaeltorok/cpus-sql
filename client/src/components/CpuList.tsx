import { useEffect } from "react";
import useCpuContext from "../hooks/useCpuContext";
import { useSearchParams } from "react-router";
import { useSwipeable } from "react-swipeable";

// Components
import Cpu from "./Cpu/Cpu";

// TypeScript types
import type { CpuType } from "../types/types";
import type { SwipeEventData } from "react-swipeable";

interface CpuListProps {
  scrollToIndex: (cpuTableId: string) => void;
}

export default function CpuList({ scrollToIndex }: CpuListProps) {
  const { dataState, uiState } = useCpuContext();
  const [searchParams, setSearchParams] = useSearchParams();

  // Get the current cards per page value if available
  const limit = searchParams.get("limit") || "8";

  // Get the current search term, if available
  const search = searchParams.get("search") || "";

  // Get the current page number
  const page = Number(searchParams.get("page")) || 1;

  // Handles keyboard navigation
  useEffect(() => {
    // Only enable keyboard navigation after the page has loaded successfully
    if (dataState.loading) return;

    function onKeyDown(event: KeyboardEvent) {
      // Left Arrow key
      if (event.key === "ArrowLeft" && page > 1) {
        setSearchParams({ page: String(page - 1), limit, search });
      }

      // Right Arrow key
      if (event.key === "ArrowRight" && page < uiState.totalPages) {
        setSearchParams({ page: String(page + 1), limit, search });
      }
    }

    // Add the event listener to the entire window,
    // preventing a certain area from having to be focused
    window.addEventListener("keydown", onKeyDown);

    // Remove the listener afterwards
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    setSearchParams,
    dataState.loading,
    uiState.totalPages,
    limit,
    page,
    search,
  ]);

  // Handle touch screen swipe gestures for page navigation
  const swipeHandler = useSwipeable({
    onSwiped: (eventData: SwipeEventData) => {
      // Previous page
      if (eventData.dir === "Right" && page > 1) {
        setSearchParams({ page: String(page - 1), limit, search });
      }

      // Next page
      if (eventData.dir === "Left" && page < uiState.totalPages) {
        setSearchParams({ page: String(page + 1), limit, search });
      }
    },
  });

  // Display a loading message while the data is being fetched by the API
  if (dataState.loading) return <h2>Loading CPUs, please wait...</h2>;

  // During a server error, display a proper message within the UI
  if (dataState.error) return <h2>Error: {dataState.error}</h2>;

  return (
    <div {...swipeHandler}>
      {dataState.cpus.length === 0 ? (
        <h2>No CPUs were found</h2>
      ) : (
        dataState.cpus.map((cpu: CpuType) => (
          <div key={cpu.id}>
            <Cpu cpu={cpu} />
            <button
              className="back-to-index-button"
              onClick={() =>
                scrollToIndex(
                  `${cpu.manufacturer.toLowerCase()}-${cpu.model.toLowerCase()}`,
                )
              }
            >
              Back to Index
            </button>
          </div>
        ))
      )}
    </div>
  );
}
