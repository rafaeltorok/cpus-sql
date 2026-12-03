import { useState } from "react";
import useCpuContext from "../hooks/useCpuContext";
import { useSearchParams } from "react-router";

// CSS styles
import "../styles/searchBar.css";

export default function SearchBar() {
  const { uiState, uiDispatch } = useCpuContext();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState<string>(searchParams.get("search") || "");

  // Set the search term into the URL params
  function handleSearch(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    // Get the current cards per page value if available
    const limit = searchParams.get("limit") || "8";

    // Set the search term into the URL params and reset the current page to the first one
    setSearchParams({ search: searchTerm, page: "1",  limit });
  }

  // Triggers when showing the search bar
  function handleShow() {
    // Get the current search term if available
    const search = searchParams.get("search") || "";
    setSearchTerm(search);
    
    uiDispatch({ type: "TOGGLE_SEARCH" });
  }

  // Triggers when clicking on Cancel to hide the search bar
  function handleHide() {
    // Get the current cards per page value if available
    const limit = searchParams.get("limit") || "8";

    // Remove the search term from the URL params and return to the first page
    setSearchParams({ page: "1",  limit });

    uiDispatch({ type: "TOGGLE_SEARCH" });
  }

  return (
    <div id="search-bar-field">
      <button
        id="show-search-button"
        type="button"
        onClick={() => !uiState.showSearch ? handleShow() : handleHide()}
      >
        {uiState.showSearch ? "Cancel" : "Search"}
      </button>
      {uiState.showSearch && (
        <form 
          onSubmit={(event) => handleSearch(event)}
          className="search-form"
        >
          <input
            type="search"
            id="search-bar-input"
            placeholder="Enter search term..."
            defaultValue={searchParams.get("search") || ""}
            onChange={(e) => setSearchTerm(e.target.value.trimStart())}
          />
          <button
            id="submit-search-button"
            type="submit"
          >
            Search
          </button>
        </form>
      )}
    </div>
  );
}
