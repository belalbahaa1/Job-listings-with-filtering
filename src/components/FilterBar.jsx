import React from "react";

const FilterBar = ({ filters, onRemoveFilter, onClear }) => {
  if (filters.length === 0) return null;

  return (
    <div className="container relative z-10 -mt-8">
      <div className="bg-white p-5 px-6 md:p-6 md:px-10 rounded-lg shadow-xl shadow-primary/10 flex items-center justify-between">
        <div className="flex flex-wrap gap-4">
          {filters.map((filter, index) => (
            <div
              key={index}
              className="flex items-center bg-neutral-background rounded overflow-hidden"
            >
              <span className="text-primary font-bold text-sm px-2 pt-1 py-1.5 leading-none">
                {filter}
              </span>
              <button
                onClick={() => onRemoveFilter(filter)}
                className="bg-primary hover:bg-neutral-very-dark transition-colors px-2 py-2 flex items-center justify-center cursor-pointer"
              >
                <img
                  src="/images/icon-remove.svg"
                  alt="Remove"
                  className="w-3 h-3"
                />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={onClear}
          className="text-neutral-dark font-bold text-sm hover:text-primary hover:underline transition-all cursor-pointer"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
