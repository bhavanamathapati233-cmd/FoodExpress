import React from "react";

const Search = ({ search, setSearch }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        margin: "30px 0",
      }}
    >
      <input
        type="text"
        placeholder="🔍 Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "60%",
          padding: "15px",
          borderRadius: "30px",
          border: "2px solid #ff6b35",
          outline: "none",
          fontSize: "17px",
        }}
      />
    </div>
  );
};

export default Search;