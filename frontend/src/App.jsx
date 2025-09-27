import { BrowserRouter, Routes, Route,Link } from "react-router-dom";
import jobs from "./data/jobs";

import Home from "./pages/Home";
import JobList from "./pages/JobList";
import JobDetail from "./pages/JobDetail";
import Navbar from "./components/ui/Navbar";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Companies from "./pages/Companies";
import Footer from "./components/ui/footer";
import PostJOb from "./pages/PostJob";
import { SignIn, SignUp } from "@clerk/clerk-react";
import ProtectedRoute from "./components/ProtectedRoute";
import PostJob from "./pages/PostJob";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<JobList />} />
        <Route path="/jobs/:id" element={<JobDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/companies" element={<Companies />} />
           <Route path="/post-job" element={
              <ProtectedRoute>
            <PostJob />
          </ProtectedRoute>
           } />


      </Routes>
<Footer />
 
    </BrowserRouter>
  );
}

export default App;
