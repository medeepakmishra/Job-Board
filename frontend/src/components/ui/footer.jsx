export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-100 mt-10 py-6 flex flex-col bottom-0  justify-between left-0 w-full bg-gray-800 text-white p-4 text-center h-20 ">
      <div className="max-w-6xl mx-auto px-4  flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <span className="text-lg font-bold tracking-wide">JobBoard</span>
          <p className="text-sm text-gray-400">Connecting Talents & Opportunities</p>
        </div>
        <div className="flex space-x-6 mb-4 md:mb-0">
          <a href="/about" className="hover:text-blue-400 transition">About</a>
          <a href="/companies" className="hover:text-blue-400 transition">Companies</a>
          <a href="/contact" className="hover:text-blue-400 transition">Contact</a>
        </div>
        <div className="text-sm text-gray-400">
          © {new Date().getFullYear()} JobBoard. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
