










import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SignedIn, SignedOut, SignInButton, SignOutButton, UserButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Left Section: Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              JobBoard
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
            <Link to="/jobs" className="text-gray-700 hover:text-blue-600">Jobs</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600">About</Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600">Contact</Link>
            <Link to="/post-job" className="text-gray-700 hover:text-blue-600">Post Job</Link>
          </div>

          {/* Right Section: Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <SignedOut>
              <SignInButton mode="modal">
      <Button variant="outline">Login</Button>
    </SignInButton>
            </SignedOut>

            <SignedIn>
              <UserButton />
              <SignOutButton>
                <Button variant="outline">Logout</Button>
              </SignOutButton>
            </SignedIn>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <div className="px-4 py-3 space-y-2">
            <Link to="/jobs" className="block text-gray-700 hover:text-blue-600">Jobs</Link>
            <Link to="/companies" className="block text-gray-700 hover:text-blue-600">Companies</Link>
            <Link to="/about" className="block text-gray-700 hover:text-blue-600">About</Link>
            <Link to="/contact" className="block text-gray-700 hover:text-blue-600">Contact</Link>
            <Link to="/post-job" className="block text-gray-700 hover:text-blue-600">Post Job</Link>

            {/* Mobile Auth Buttons */}
            <div className="pt-4 flex flex-col space-y-2">
              <SignedOut>
                <SignInButton>
                  <Button variant="outline" className="w-full">Login</Button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <UserButton />
                <SignOutButton>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Logout
                  </Button>
                </SignOutButton>
              </SignedIn>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
