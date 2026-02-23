import React from "react";

const JobCard = ({ job, onTagClick }) => {
  const tags = [job.role, job.level, ...job.languages, ...job.tools];

  return (
    <div
      className={`relative flex flex-col md:flex-row md:items-center justify-between bg-white px-6 pb-6 pt-10 md:py-8 rounded-lg shadow-xl shadow-primary/10 mb-10 md:mb-6 ${job.featured ? "border-l-4 border-primary" : ""}`}
    >
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        {/* Company Logo */}
        <div className="absolute top-0 -translate-y-1/2 md:static md:translate-y-0">
          <img
            src={job.logo.replace("./", "/")}
            alt={job.company}
            className="w-12 h-12 md:w-20 md:h-20"
          />
        </div>

        {/* Job Info */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-4">
            <span className="text-primary font-bold text-sm md:text-base">
              {job.company}
            </span>
            <div className="flex gap-2">
              {job.new && (
                <span className="bg-primary text-white font-bold text-xs uppercase px-2 py-1 rounded-full pt-1.5 leading-none">
                  New!
                </span>
              )}
              {job.featured && (
                <span className="bg-neutral-very-dark text-white font-bold text-xs uppercase px-2 py-1 rounded-full pt-1.5 leading-none">
                  Featured
                </span>
              )}
            </div>
          </div>

          <h2 className="text-neutral-very-dark font-bold text-lg md:text-xl hover:text-primary cursor-pointer transition-colors">
            {job.position}
          </h2>

          <div className="flex items-center gap-2 text-neutral-dark text-sm md:text-base font-medium">
            <span>{job.postedAt}</span>
            <span className="w-1 h-1 bg-neutral-dark rounded-full"></span>
            <span>{job.contract}</span>
            <span className="w-1 h-1 bg-neutral-dark rounded-full"></span>
            <span>{job.location}</span>
          </div>
        </div>
      </div>

      {/* Tags Divider for Mobile */}
      <hr className="md:hidden my-4 border-neutral-dark/20" />

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-4">
        {tags.map((tag, index) => (
          <button
            key={index}
            onClick={() => onTagClick(tag)}
            className="bg-neutral-background text-primary font-bold text-sm px-2 py-1.5 rounded pt-2 leading-none hover:bg-primary hover:text-white transition-all cursor-pointer"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default JobCard;
