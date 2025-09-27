






import { useEffect, useState } from "react";
import axios from "axios";

import { useNavigate } from "react-router-dom";



export default function JobsList() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [skillFilter, setSkillFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6;

  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get("http://localhost:5000/jobs");
        // Sort jobs by newest first
        const sortedJobs = res.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setJobs(sortedJobs);
        setFilteredJobs(sortedJobs);
      } catch (error) {
        console.error("❌ Failed to fetch jobs:", error);
      }
    };
    fetchJobs();
  }, []);

  // Filter logic
  useEffect(() => {
    let temp = [...jobs];

    if (search) {
      temp = temp.filter(
        (job) =>
          job.title.toLowerCase().includes(search.toLowerCase()) ||
          job.company.toLowerCase().includes(search.toLowerCase()) ||
          job.location.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (typeFilter) temp = temp.filter((job) => job.type === typeFilter);
    if (locationFilter)
      temp = temp.filter((job) =>
        job.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    if (skillFilter)
      temp = temp.filter((job) =>
        job.skills?.some((skill) =>
          skill.toLowerCase().includes(skillFilter.toLowerCase())
        )
      );

    setFilteredJobs(temp);
    setCurrentPage(1);
  }, [search, typeFilter, locationFilter, skillFilter, jobs]);

  // Pagination
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-10">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-10">
        Available Jobs
      </h1>

      {/* Search + Filters */}
      <div className="flex flex-wrap gap-4 justify-center mb-8">
        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg p-2 w-60"
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="border rounded-lg p-2"
        >
          <option value="">All Types</option>
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Internship">Internship</option>
          <option value="Contract">Contract</option>
        </select>

        <input
          type="text"
          placeholder="Filter by Location"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="border rounded-lg p-2 w-52"
        />

        <input
          type="text"
          placeholder="Filter by Skill"
          value={skillFilter}
          onChange={(e) => setSkillFilter(e.target.value)}
          className="border rounded-lg p-2 w-52"
        />
      </div>

      {/* Job Cards */}
      {currentJobs.length === 0 ? (
        <p className="text-center text-gray-500">No jobs found.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {currentJobs.map((job) => (
            <div
              key={job._id}
              className="bg-white rounded-2xl shadow-lg p-6 border border-blue-100 hover:shadow-2xl hover:scale-[1.02] transition transform cursor-pointer"
              onClick={() => navigate(`/jobs/${job._id}`)}
            >
              <h2 className="text-xl font-semibold text-purple-700">{job.title}</h2>
              <p className="text-gray-600">{job.company}</p>
              <p className="text-gray-500 text-sm">{job.location}</p>

              <div className="mt-3">
                <span className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                  {job.type}
                </span>
              </div>

              <p className="mt-3 text-gray-700 text-sm">
                💰 Salary: <span className="font-medium text-blue-600">{job.salary || "Not Disclosed"}</span>
              </p>

              {job.skills && job.skills.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-purple-100 text-purple-700 px-2 py-1 rounded-md text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              {/* Posted date */}
              <p className="text-gray-400 text-xs mt-1">
                Posted on: {new Date(job.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 gap-4">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="text-gray-700 font-medium">
            Page {currentPage} of {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="px-4 py-2 bg-purple-600 text-white rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
