import React from "react";

const Sidebar = ({ categories, activeCategory, onCategoryClick }) => {
  return (
    <div
      className="bg-white shadow p-3"
      style={{ width: "250px", height: "100vh", overflowY: "auto" }}
    >
      <h5 className="mb-3">Categories</h5>

      {categories.map((cat, idx) => (
        <div
          key={idx}
          className={`d-flex justify-content-between align-items-center p-2 mb-1 ${
            activeCategory === cat.name
              ? "border-start border-3 border-warning bg-light fw-bold text-warning"
              : ""
          }`}
          style={{ cursor: "pointer" }}
          onClick={() => onCategoryClick(cat.name)}
        >
          <span>{cat.name}</span>
          {cat.count && <span className="badge bg-secondary">{cat.count}</span>}
        </div>
      ))}
    </div>
  );
};

export default Sidebar;