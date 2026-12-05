import { useSearchParams } from "react-router";

export default function useLimit() {
  const [searchParams, setSearchParams] = useSearchParams();
  const limit = searchParams.get("limit") || 10;
  const search = searchParams.get("search") || "";

  function setLimit(limit: string) {
    setSearchParams({
      page: "1",
      limit: String(limit),
      search,
    });
  }

  return { limit, setLimit };
}
