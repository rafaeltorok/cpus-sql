import useCpuContext from "../hooks/useCpuContext";
import { useSearchParams } from "react-router";

export default function Counter() {
  const { uiState } = useCpuContext();
  const [searchParams] = useSearchParams();

  return (
    <div>
      {searchParams.get("search") ? (
        <p>Search results: {uiState.totalCount}</p>
      ) : (
        <p>Processors available: {uiState.totalCount}</p>
      )}
    </div>
  );
}
