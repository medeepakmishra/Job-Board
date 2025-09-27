// // const express = require("express");
// // const mongoose = require("mongoose");
// // const cors = require("cors");

// // const app = express();
// // app.use(cors());
// // app.use(express.json());

// // // MongoDB Atlas connection


// // mongoose.connect(
// //   "mongodb+srv://medeepakmishra:Medeepakmishra%4012@jobboard.qtagu0r.mongodb.net/jobPortalDB?retryWrites=true&w=majority&appName=JobBoard",
// //   {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   }
// // );


// // // Job schema
// // // const JobSchema = new mongoose.Schema({
// // //   title: String,
// // //   company: String,
// // //   location: String,
// // //   skills: String,

// // //   description: String,
// // //   applyLink: String,
// // //   salary: String,
// // // });

// // const jobSchema = new mongoose.Schema({
// //   title: { type: String, required: true },
// //   company: { type: String, required: true },
// //   location: { type: String, required: true },
// //   skills: { type: [String], required: true },
// //   description: { type: String },
// //   type: { type: String, enum: ["Full-Time", "Part-Time", "Internship", "Contract"], required: true },
// //   salary: { type: String, required: true }, // Add salary here
// // });
// // const Job = mongoose.model("Job", JobSchema);

// // // Routes
// // app.get("/jobs", async (req, res) => {
// //   const jobs = await Job.find();
// //   res.json(jobs);
// // });

// // app.post("/jobs", async (req, res) => {
// //   const job = new Job(req.body);
// //   await job.save();
// //   res.json(job);
// // });

// // const PORT = 5000;
// // app.listen(PORT, () => console.log(`Server running on port ${PORT}`));











// // const express = require("express");
// // const mongoose = require("mongoose");
// // const cors = require("cors");

// // const app = express();
// // app.use(cors());
// // app.use(express.json());

// // // MongoDB Atlas connection
// // mongoose.connect(
// //   "mongodb+srv://medeepakmishra:Medeepakmishra%4012@jobboard.qtagu0r.mongodb.net/jobPortalDB?retryWrites=true&w=majority&appName=JobBoard",
// //   {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   }
// // );

// // Job schema
// // const jobSchema = new mongoose.Schema({
// //   title: { type: String, required: true },
// //   company: { type: String, required: true },
// //   location: { type: String, required: true },
// //   skills: { type: [String], required: true },
// //   description: { type: String },
// //   type: {
// //     type: String,
// //     enum: ["Full-Time", "Part-Time", "Internship", "Contract"],
// //     required: true,
// //   },
// //   salary: { type: String, required: true }, // keep salary as string to match user input
// // });





// // const jobSchema = new mongoose.Schema({
// //   title: { type: String, required: true },
// //   company: { type: String, required: true },
// //   location: { type: String, required: true },
// //   skills: { type: [String], required: false }, // changed to false
// //   description: { type: String },
// //   type: { type: String, enum: ["Full-Time", "Part-Time", "Internship", "Contract"], required: false }, // false
// //   salary: { type: String, required: true }
// // });

// // const Job = mongoose.model("Job", jobSchema);

// // // Routes
// // app.get("/jobs", async (req, res) => {
// //   try {
// //     const jobs = await Job.find();
// //     res.json(jobs);
// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // });

// // app.post("/jobs", async (req, res) => {
// //   try {
// //     const job = new Job(req.body);
// //     await job.save();
// //     res.json(job);
// //   } catch (err) {
// //     res.status(400).json({ message: err.message });
// //   }
// // });

// // const PORT = 5000;
// // app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




// // const express = require("express");
// // const mongoose = require("mongoose");
// // const cors = require("cors");

// // const app = express();
// // app.use(cors());
// // app.use(express.json());

// // // Connect to MongoDB Atlas
// // mongoose.connect(
// //   "mongodb+srv://medeepakmishra:Medeepakmishra%4012@jobboard.qtagu0r.mongodb.net/jobPortalDB?retryWrites=true&w=majority&appName=JobBoard",
// //   {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   }
// // );

// // // Job schema including salary, skills (array) and type
// // const jobSchema = new mongoose.Schema({
// //   title: { type: String, required: true },
// //   company: { type: String, required: true },
// //   location: { type: String, required: true },
// //   skills: { type: [String], default: [] }, // optional array of skills
// //   description: { type: String },
// //   type: { type: String, enum: ["Full-Time", "Part-Time", "Internship", "Contract"], default: "Full-Time" },
// //   salary: { type: String, required: true },
// //   applyLink: { type: String }
// // });

// // const Job = mongoose.model("Job", jobSchema);

// // // Get all jobs
// // app.get("/jobs", async (req, res) => {
// //   try {
// //     const jobs = await Job.find();
// //     res.json(jobs);
// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // });

// // // Create a new job
// // app.post("/jobs", async (req, res) => {
// //   try {
// //     // Parse skills from comma separated string if given
// //     let skillsArray = [];
// //     if (req.body.skills && typeof req.body.skills === "string") {
// //       skillsArray = req.body.skills.split(",").map(s => s.trim());
// //     }

// //     // Create job object with skills array
// //     const jobData = {
// //       ...req.body,
// //       skills: skillsArray
// //     };

// //     const job = new Job(jobData);
// //     await job.save();
// //     res.json(job);
// //   } catch (err) {
// //     res.status(400).json({ message: err.message });
// //   }
// // });

// // const PORT = 5000;
// // app.listen(PORT, () => console.log(`Server running on port ${PORT}`));












// // const express = require("express");
// // const mongoose = require("mongoose");
// // const cors = require("cors");

// // const app = express();
// // app.use(cors());
// // app.use(express.json());

// // // MongoDB Atlas connection
// // mongoose.connect(
// //   "mongodb+srv://medeepakmishra:Medeepakmishra%4012@jobboard.qtagu0r.mongodb.net/jobPortalDB?retryWrites=true&w=majority&appName=JobBoard",
// //   {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   }
// // );

// // // Job schema
// // const jobSchema = new mongoose.Schema({
// //   title: { type: String, required: true },
// //   company: { type: String, required: true },
// //   location: { type: String, required: true },
// //   skills: { type: [String], default: [] }, // Optional array of skills
// //   description: { type: String },
// //   type: {
// //     type: String,
// //     enum: ["Full-Time", "Part-Time", "Internship", "Contract"],
// //     default: "Full-Time",
// //   },
// //   salary: { type: String, required: true },
// //   applyLink: { type: String },
// // });

// // const Job = mongoose.model("Job", jobSchema);

// // // Get all jobs
// // app.get("/jobs", async (req, res) => {
// //   try {
// //     const jobs = await Job.find();
// //     res.json(jobs);
// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // });

// // // Post a new job
// // app.post("/jobs", async (req, res) => {
// //   try {
// //     let skillsArray = [];
// //     if (req.body.skills && typeof req.body.skills === "string") {
// //       skillsArray = req.body.skills.split(",").map((s) => s.trim()).filter(Boolean);
// //     }

// //     const jobData = {
// //       ...req.body,
// //       skills: skillsArray,
// //     };

// //     const job = new Job(jobData);
// //     await job.save();
// //     res.json(job);
// //   } catch (err) {
// //     res.status(400).json({ message: err.message });
// //   }
// // });

// // const PORT = 5000;
// // app.listen(PORT, () => console.log(`Server running on port ${PORT}`));










// // const express = require("express");
// // const mongoose = require("mongoose");
// // const cors = require("cors");

// // const app = express();
// // app.use(cors());
// // app.use(express.json());

// // mongoose.connect(
// //   "mongodb+srv://medeepakmishra:Medeepakmishra%4012@jobboard.qtagu0r.mongodb.net/jobPortalDB?retryWrites=true&w=majority&appName=JobBoard",
// //   { useNewUrlParser: true, useUnifiedTopology: true }
// // );

// // const jobSchema = new mongoose.Schema({
// //   title: String, company: String, location: String, description: String, 
// //   applyLink: String, salary: String, skills: [String], type: String,
// // });

// // const Job = mongoose.model("Job", jobSchema);

// // app.post("/jobs", async (req, res) => {
// //   try {
// //     // Parse skills to array if needed
// //     const skills = req.body.skills
// //       ? req.body.skills.split(",").map((s) => s.trim()).filter(Boolean)
// //       : [];
// //     const job = new Job({ ...req.body, skills });
// //     await job.save();
// //     res.json(job);
// //   } catch (error) {
// //     res.status(400).json({ message: error.message });
// //   }
// // });

// // app.get("/jobs", async (req, res) => {
// //   res.json(await Job.find());
// // });

// // const PORT = 5000;
// // app.listen(PORT, () => console.log(`Server running on port ${PORT}`));







// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

// // ✅ Connect to MongoDB
// mongoose
//   .connect(
//     "mongodb+srv://medeepakmishra:Medeepakmishra%4012@jobboard.qtagu0r.mongodb.net/jobPortalDB?retryWrites=true&w=majority&appName=JobBoard",
//     { useNewUrlParser: true, useUnifiedTopology: true }
//   )
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// // ✅ Schema with validation
// const jobSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   company: { type: String, required: true },
//   location: { type: String, default: "" },
//   description: { type: String, default: "" },
//   applyLink: { type: String, default: "" },
//   salary: { type: String, default: "" },
//   skills: { type: [String], default: [] },
//   type: { type: String, enum: ["Full-Time", "Part-Time", "Internship", "Contract"], default: "Full-Time" },
// });

// const Job = mongoose.model("Job", jobSchema);

// ✅ Post a Job
// app.post("/jobs", async (req, res) => {
//   try {
//     const skills = req.body.skills
//       ? req.body.skills.split(",").map((s) => s.trim()).filter(Boolean)
//       : [];

//     const jobData = { ...req.body, skills };
//     console.log("📩 Incoming Job Data:", jobData);

//     const job = new Job(jobData);
//     await job.save();

//     res.json(job);
//   } catch (error) {
//     console.error("❌ Error saving job:", error);
//     res.status(400).json({ message: error.message });
//   }
// });



// app.post("/jobs", async (req, res) => {
//   try {
//     console.log("📩 RAW Body:", req.body);

//     const skills = req.body.skills
//       ? req.body.skills.split(",").map((s) => s.trim()).filter(Boolean)
//       : [];

//     const jobData = { ...req.body, skills };

//     console.log("✅ Final Job Data Before Save:", jobData);

//     const job = new Job(jobData);
//     await job.save();

//     res.json(job);
//   } catch (error) {
//     console.error("❌ Error saving job:", error);
//     res.status(400).json({ message: error.message });
//   }
// });


// // ✅ Get all jobs
// app.get("/jobs", async (req, res) => {
//   try {
//     const jobs = await Job.find();
//     res.json(jobs);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// const PORT = 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));











// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

// // ✅ Connect to MongoDB
// mongoose
//   .connect(
//     "mongodb+srv://medeepakmishra:Medeepakmishra%4012@jobboard.qtagu0r.mongodb.net/jobPortalDB?retryWrites=true&w=majority&appName=JobBoard",
//     { useNewUrlParser: true, useUnifiedTopology: true }
//   )
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// // ✅ Schema with defaults
// const jobSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   company: { type: String, required: true },
//   location: { type: String, default: "Not Provided" },
//   description: { type: String, default: "" },
//   applyLink: { type: String, default: "" },
//   salary: { type: String, default: "Not Disclosed" },
//   skills: { type: [String], default: [] },
//   type: {
//     type: String,
//     enum: ["Full-Time", "Part-Time", "Internship", "Contract"],
//     default: "Full-Time",
//   },
// });

// const Job = mongoose.model("Job", jobSchema);

// // ✅ Post a Job
// app.post("/jobs", async (req, res) => {
//   try {
//     console.log("📩 RAW Request Body:", req.body); // <-- IMPORTANT

//     const skills = req.body.skills
//       ? req.body.skills.split(",").map((s) => s.trim()).filter(Boolean)
//       : [];

//     const jobData = {
//       ...req.body,
//       skills,
//       salary: req.body.salary || "Not Disclosed",
//       type: req.body.type || "Full-Time",
//     };

//     console.log("✅ Final Job Data Before Save:", jobData); // <-- IMPORTANT

//     const job = new Job(jobData);
//     await job.save();
//     res.json(job);
//   } catch (error) {
//     console.error("❌ Error saving job:", error);
//     res.status(400).json({ message: error.message });
//   }
// });


// // Get single job by ID
// app.get("/jobs/:id", async (req, res) => {
//   try {
//     const job = await Job.findById(req.params.id);
//     if (!job) {
//       return res.status(404).json({ message: "Job not found" });
//     }
//     res.json(job);
//   } catch (error) {
//     console.error("❌ Error fetching job:", error);
//     res.status(500).json({ message: error.message });
//   }
// });

// // ✅ Get all jobs
// app.get("/jobs", async (req, res) => {
//   try {
//     const jobs = await Job.find();
//     res.json(jobs);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// const PORT = 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));













const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(
  "mongodb+srv://medeepakmishra:Medeepakmishra%4012@jobboard.qtagu0r.mongodb.net/jobPortalDB?retryWrites=true&w=majority&appName=JobBoard",
  { useNewUrlParser: true, useUnifiedTopology: true }
)
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.error("❌ MongoDB connection error:", err));


// Job Schema with timestamps
const jobSchema = new mongoose.Schema(
  {
    title: String,
    company: String,
    location: String,
    description: String,
    applyLink: String,
    salary: String,
    skills: [String],
    type: String,
  },
  { timestamps: true } // ✅ This will create createdAt and updatedAt fields automatically
);

const Job = mongoose.model("Job", jobSchema);

// Create job
app.post("/jobs", async (req, res) => {
  try {
    const skills = req.body.skills
      ? req.body.skills.split(",").map((s) => s.trim()).filter(Boolean)
      : [];
    const job = new Job({ ...req.body, skills });
    await job.save();
    res.json(job);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all jobs
app.get("/jobs", async (req, res) => {
  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get job by ID
app.get("/jobs/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid job ID" });
  }

  try {
    const job = await Job.findById(id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
