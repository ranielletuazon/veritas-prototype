import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl px-4">
      <div className="bg-white/80 backdrop-blur-md border border-gray-200 shadow-lg rounded-full px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-gray-900 tracking-tight"
          >
            Veritas
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-black font-medium transition-colors duration-200"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="text-gray-700 hover:text-black font-medium transition-colors duration-200"
            >
              About
            </Link>

            <Link
              to="/services"
              className="text-gray-700 hover:text-black font-medium transition-colors duration-200"
            >
              Services
            </Link>

            <Link
              to="/contact"
              className="text-gray-700 hover:text-black font-medium transition-colors duration-200"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}