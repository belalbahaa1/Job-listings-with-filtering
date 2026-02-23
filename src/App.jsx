import { useState } from "react";
import jobData from "../data.json";
import JobCard from "./components/JobCard";
import FilterBar from "./components/FilterBar";

function App() {
  const [filters, setFilters] = useState([]);

  const addFilter = (tag) => {
    if (!filters.includes(tag)) {
      setFilters([...filters, tag]);
    }
  };

  const removeFilter = (tagToRemove) => {
    setFilters(filters.filter((tag) => tag !== tagToRemove));
  };

  const clearFilters = () => {
    setFilters([]);
  };

  const filteredJobs = jobData.filter((job) => {
    const jobTags = [job.role, job.level, ...job.languages, ...job.tools];
    return filters.every((filter) => jobTags.includes(filter));
  });

  return (
    <div className="min-h-screen bg-neutral-background font-spartan">
      {/* Header */}
      <header className="bg-primary h-40 w-full relative overflow-hidden">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/images/bg-header-desktop.svg"
          />
          <img
            src="/images/bg-header-mobile.svg"
            className="w-full h-full object-cover"
            alt="Header Background"
          />
        </picture>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        <FilterBar
          filters={filters}
          onRemoveFilter={removeFilter}
          onClear={clearFilters}
        />

        <div
          className={`container mt-16 flex flex-col gap-4 ${filters.length > 0 ? "mt-10" : "mt-16"}`}
        >
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} onTagClick={addFilter} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
