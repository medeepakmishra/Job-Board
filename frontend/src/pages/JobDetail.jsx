


import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/jobs/${id}`);
        setJob(res.data);
        setLoading(false);
      } catch (err) {
        console.error("❌ Failed to fetch job:", err);
        setError("Job not found");
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  if (loading) return <p className="text-center mt-20">Loading job details...</p>;
  if (error) return <p className="text-center mt-20 text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-10">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-purple-700 mb-4">{job.title}</h1>
        <p className="text-gray-600 mb-1 font-medium">{job.company}</p>
        <p className="text-gray-500 mb-3">{job.location}</p>

        <div className="mb-3">
          <span className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            {job.type}
          </span>
        </div>

        <p className="text-gray-700 mb-3">
          💰 Salary: <span className="font-medium text-blue-600">{job.salary}</span>
        </p>

        {job.skills && job.skills.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {job.skills.map((skill, i) => (
              <span
                key={i}
                className="bg-purple-100 text-purple-700 px-2 py-1 rounded-md text-xs"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        <h2 className="text-xl font-semibold mb-2 text-blue-700">Job Description</h2>
        <p className="text-gray-700 mb-6">{job.description || "No description provided."}</p>

        {job.applyLink && (
          <a
            href={job.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg hover:opacity-90 transition"
          >
            Apply Now
          </a>
        )}
      </div>
    </div>
  );
}
