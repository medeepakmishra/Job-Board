const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to a different cluster for contact messages
mongoose.connect(
  "mongodb+srv://medeepakmishra:Medeepakmishra%4012@jobboard.qtagu0r.mongodb.net/jobPortalDB?retryWrites=true&w=majority&appName=JobBoard",
  { useNewUrlParser: true, useUnifiedTopology: true }
)
.then(() => console.log("✅ Connected to contactDB"))
.catch((err) => console.error("❌ contactDB connection error:", err));

// Contact Schema
const contactSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    subject: String,
    message: String,
  },
  { timestamps: true } // automatically adds createdAt and updatedAt
);

const Contact = mongoose.model("Contact", contactSchema);

// Save contact message
app.post("/contact", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.json({ message: "Contact message sent successfully!" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

const PORT = 5001; // You can run this backend on a different port
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
