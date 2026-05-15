import veritaslogo from "../assets/veritaslogi.png";

export default function Header() {
  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <div className="w-full max-w-screen-xl mx-auto flex items-center justify-between rounded-full bg-white/80 backdrop-blur-md shadow-lg border border-gray-200/60 md:px-12 md:py-5 px-4 py-3">

        {/* Logo + Brand */}
        <a href="/" className="flex items-center gap-2.5 group shrink-0">
          <img src={veritaslogo} alt="Veritas Logo" className="w-12 h-12"/>
          <span className="font-semibold text-gray-900 tracking-tight text-[15px] group-hover:text-blue-600 transition-colors duration-200">
            VERITAS
          </span>
        </a>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-1">
          {[
            { label: "SERVICES", href: "#" },
            { label: "CAREERS", href: "#" },
            { label: "ABOUT US", href: "#" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="px-3.5 py-1.5 rounded-full text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-150"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-100 transition-all duration-150">
            LOGIN
          </button>
          <button className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 active:scale-95 transition-all duration-150">
            GET STARTED
          </button>
        </div>

      </div>
    </header>
  );
}