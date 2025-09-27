// Dummy job dataset with real-sounding companies
const companyNames = [
  "TechNova", "InnoSoft", "CloudCore", "NextGen Systems",
  "DataSphere", "CyberWorks", "CodeCraft", "SmartEdge",
  "PixelLogic", "AIverse"
];

const jobs = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  title: `Software Engineer ${i + 1}`,
  company: companyNames[i % companyNames.length],
  location: "Remote",
  skills: ["React", "Node.js", "Tailwind"],
  description:
    "We are looking for a passionate developer who can work on frontend and backend. Strong knowledge of JavaScript, React, Node.js, and TailwindCSS required. Prior experience in building scalable apps is a plus."
}));

export default jobs;
