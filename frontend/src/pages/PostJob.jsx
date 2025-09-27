// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function PostJob() {
//   const navigate = useNavigate();

//   const [job, setJob] = useState({
//     title: "",
//     company: "",
//     location: "",
//     description: "",
//     applyLink: "",
//     salary: "",
//   });

//   const handleChange = (e) => {
//     setJob({ ...job, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post("http://localhost:5000/jobs", job);
//       alert("✅ Job Posted Successfully!");
//       navigate("/jobs");
//     } catch (error) {
//       console.error(error);
//       alert("❌ Failed to post job.");
//     }
//   };

//   return (
//     <>
//       <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6 ">
//         <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
//           <h1 className="text-2xl font-bold text-blue-700 mb-6">Post a Job</h1>

//           <form onSubmit={handleSubmit} className="space-y-4">
//             <input
//               type="text"
//               name="title"
//               placeholder="Job Title"
//               value={job.title}
//               onChange={handleChange}
//               className="w-full border rounded-lg p-3"
//               required
//             />
//             <input
//               type="text"
//               name="company"
//               placeholder="Company"
//               value={job.company}
//               onChange={handleChange}
//               className="w-full border rounded-lg p-3"
//               required
//             />
//             <input
//               type="text"
//               name="location"
//               placeholder="Location"
//               value={job.location}
//               onChange={handleChange}
//               className="w-full border rounded-lg p-3"
//             />
//             <textarea
//               name="description"
//               placeholder="Job Description"
//               value={job.description}
//               onChange={handleChange}
//               className="w-full border rounded-lg p-3"
//               rows="4"
//             />
//             <input
//               type="text"
//               name="applyLink"
//               placeholder="Google Form Link"
//               value={job.applyLink}
//               onChange={handleChange}
//               className="w-full border rounded-lg p-3"
//             />

//             <input
//               type="text"
//               name="salary"
//               placeholder="Salary"
//               value={job.salary}
//               onChange={handleChange}
//               className="w-full border rounded-lg p-3"
//             />

//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
//             >
//               Post Job
//             </button>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// }





// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function PostJob() {
//   const navigate = useNavigate();

//   const [job, setJob] = useState({
//     title: "",
//     company: "",
//     location: "",
//     description: "",
//     applyLink: "",
//     salary: "",
//     skills: "", // comma separated string input
//     type: "Full-Time", // default
//   });

//   const handleChange = (e) => {
//     setJob({ ...job, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post("http://localhost:5000/jobs", job);
//       alert("✅ Job Posted Successfully!");
//       navigate("/jobs");
//     } catch (error) {
//       console.error(error);
//       alert("❌ Failed to post job.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6 ">
//       <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
//         <h1 className="text-2xl font-bold text-blue-700 mb-6">Post a Job</h1>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             name="title"
//             placeholder="Job Title"
//             value={job.title}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             required
//           />
//           <input
//             type="text"
//             name="company"
//             placeholder="Company"
//             value={job.company}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             required
//           />
//           <input
//             type="text"
//             name="location"
//             placeholder="Location"
//             value={job.location}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           />
//           <textarea
//             name="description"
//             placeholder="Job Description"
//             value={job.description}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             rows="4"
//           />
//           <input
//             type="text"
//             name="skills"
//             placeholder="Skills (comma separated)"
//             value={job.skills}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           />
//           <select
//             name="type"
//             value={job.type}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           >
//             <option value="Full-Time">Full-Time</option>
//             <option value="Part-Time">Part-Time</option>
//             <option value="Internship">Internship</option>
//             <option value="Contract">Contract</option>
//           </select>
//           <input
//             type="text"
//             name="salary"
//             placeholder="Salary"
//             value={job.salary}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             required
//           />
//           <input
//             type="text"
//             name="applyLink"
//             placeholder="Google Form Link"
//             value={job.applyLink}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
//           >
//             Post Job
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }











// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function PostJob() {
//   const navigate = useNavigate();
//   const [job, setJob] = useState({
//     title: "",
//     company: "",
//     location: "",
//     description: "",
//     applyLink: "",
//     salary: "",
//     skills: "",
//     type: "Full-Time",
//   });

//   const handleChange = (e) => {
//     setJob({ ...job, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post("http://localhost:5000/jobs", job);
//       alert("✅ Job Posted Successfully!");
//       navigate("/jobs");
//     } catch (error) {
//       console.error(error);
//       alert("❌ Failed to post job.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6 ">
//       <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
//         <h1 className="text-2xl font-bold text-blue-700 mb-6">Post a Job</h1>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             name="title"
//             placeholder="Job Title"
//             value={job.title}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             required
//           />
//           <input
//             type="text"
//             name="company"
//             placeholder="Company"
//             value={job.company}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             required
//           />
//           <input
//             type="text"
//             name="location"
//             placeholder="Location"
//             value={job.location}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           />
//           <textarea
//             name="description"
//             placeholder="Job Description"
//             value={job.description}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             rows="4"
//           />
//           <input
//             type="text"
//             name="skills"
//             placeholder="Skills (comma separated)"
//             value={job.skills}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           />
//           <select
//             name="type"
//             value={job.type}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           >
//             <option value="Full-Time">Full-Time</option>
//             <option value="Part-Time">Part-Time</option>
//             <option value="Internship">Internship</option>
//             <option value="Contract">Contract</option>
//           </select>
//           <input
//             type="text"
//             name="salary"
//             placeholder="Salary"
//             value={job.salary}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             required
//           />
//           <input
//             type="text"
//             name="applyLink"
//             placeholder="Google Form Link"
//             value={job.applyLink}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
//           >
//             Post Job
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }









// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function PostJob() {
//   const navigate = useNavigate();

//   const [job, setJob] = useState({
//     title: "",
//     company: "",
//     location: "",
//     description: "",
//     applyLink: "",
//     salary: "",
//     skills: "",
//     type: "Full-Time",
//   });

//   // ✅ Handle input change
//   const handleChange = (e) => {
//     setJob({ ...job, [e.target.name]: e.target.value });
//   };

//   // ✅ Submit form
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post("http://localhost:5000/jobs", job);
//       alert("✅ Job Posted Successfully!");
//       navigate("/jobs");
//     } catch (error) {
//       console.error("❌ Failed to post job:", error);
//       alert("❌ Failed to post job.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
//       <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
//         <h1 className="text-2xl font-bold text-blue-700 mb-6">Post a Job</h1>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             name="title"
//             placeholder="Job Title"
//             value={job.title}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             required
//           />
//           <input
//             type="text"
//             name="company"
//             placeholder="Company"
//             value={job.company}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             required
//           />
//           <input
//             type="text"
//             name="location"
//             placeholder="Location"
//             value={job.location}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           />
//           <textarea
//             name="description"
//             placeholder="Job Description"
//             value={job.description}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             rows="4"
//           />
//           <input
//             type="text"
//             name="skills"
//             placeholder="Skills (comma separated, e.g. React, Node.js, MongoDB)"
//             value={job.skills}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           />
//           <select
//             name="type"
//             value={job.type}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           >
//             <option value="Full-Time">Full-Time</option>
//             <option value="Part-Time">Part-Time</option>
//             <option value="Internship">Internship</option>
//             <option value="Contract">Contract</option>
//           </select>
//           <input
//             type="text"
//             name="salary"
//             placeholder="Salary"
//             value={job.salary}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             required
//           />
//           <input
//             type="text"
//             name="applyLink"
//             placeholder="Google Form / Apply Link"
//             value={job.applyLink}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
//           >
//             Post Job
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }







// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function PostJob() {
//   const navigate = useNavigate();

//   const [job, setJob] = useState({
//     title: "",
//     company: "",
//     location: "",
//     description: "",
//     applyLink: "",
//     salary: "",
//     skills: "",
//     type: "Full-Time", // ✅ default set
//   });

//   const handleChange = (e) => {
//     setJob({ ...job, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const jobData = {
//         ...job,
//         salary: job.salary || "Not Disclosed",
//         skills: job.skills || "",
//         type: job.type || "Full-Time",
//       };

//       console.log("📤 Sending Job Data:", jobData);

//       await axios.post("http://localhost:5000/jobs", jobData);
//       alert("✅ Job Posted Successfully!");
//       navigate("/jobs");
//     } catch (error) {
//       console.error("❌ Failed to post job:", error);
//       alert("❌ Failed to post job.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
//       <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
//         <h1 className="text-2xl font-bold text-blue-700 mb-6">Post a Job</h1>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             name="title"
//             placeholder="Job Title"
//             value={job.title}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             required
//           />
//           <input
//             type="text"
//             name="company"
//             placeholder="Company"
//             value={job.company}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             required
//           />
//           <input
//             type="text"
//             name="location"
//             placeholder="Location"
//             value={job.location}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           />
//           <textarea
//             name="description"
//             placeholder="Job Description"
//             value={job.description}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//             rows="4"
//           />
//           <input
//             type="text"
//             name="skills"
//             placeholder="Skills (comma separated, e.g. React, Node.js, MongoDB)"
//             value={job.skills}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           />
//           <select
//             name="type"
//             value={job.type}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           >
//             <option value="Full-Time">Full-Time</option>
//             <option value="Part-Time">Part-Time</option>
//             <option value="Internship">Internship</option>
//             <option value="Contract">Contract</option>
//           </select>
//           <input
//             type="text"
//             name="salary"
//             placeholder="Salary"
//             value={job.salary}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           />
//           <input
//             type="text"
//             name="applyLink"
//             placeholder="Google Form / Apply Link"
//             value={job.applyLink}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3"
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
//           >
//             Post Job
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }





import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function PostJob() {
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    applyLink: "",
    salary: "",       // ✅ Controlled
    skills: "",       // ✅ Controlled
    type: "Full-Time" // ✅ Controlled
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setJob((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        title: job.title,
        company: job.company,
        location: job.location,
        description: job.description,
        applyLink: job.applyLink,
        salary: job.salary,   // ✅ Explicit
        skills: job.skills,   // ✅ Explicit
        type: job.type        // ✅ Explicit
      };

      console.log("📤 Sending to backend:", payload);

      await axios.post("http://localhost:5000/jobs", payload);
      alert("✅ Job Posted Successfully!");
      navigate("/jobs");
    } catch (error) {
      console.error("❌ Failed to post job:", error);
      alert("❌ Failed to post job.");
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
        <h1 className="text-2xl font-bold text-blue-700 mb-6">Post a Job</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Job Title"
            value={job.title}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />
          <input
            type="text"
            name="company"
            placeholder="Company"
            value={job.company}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={job.location}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />
          <textarea
            name="description"
            placeholder="Job Description"
            value={job.description}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            rows="4"
          />
          <input
            type="text"
            name="skills"
            placeholder="Skills (comma separated)"
            value={job.skills}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />
          <select
            name="type"
            value={job.type}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>
          <input
            type="text"
            name="salary"
            placeholder="Salary"
            value={job.salary}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />
          <input
            type="text"
            name="applyLink"
            placeholder="Google Form / Apply Link"
            value={job.applyLink}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Post Job
          </button>
        </form>
      </div>
    </div>
  );
}
