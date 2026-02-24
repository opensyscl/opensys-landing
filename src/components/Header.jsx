import { useState } from "react";

const navLinks = [
  { label: "Home", hasDropdown: true },
  { label: "Pages", hasDropdown: true },
  { label: "Shop", hasDropdown: true },
  { label: "Blog", hasDropdown: true },
  { label: "Contact", hasDropdown: false },
];

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[90px]">
          <a href="/" className="flex items-center gap-3 shrink-0">
            <svg
              width="40"
              height="40"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="32" height="32" rx="8" fill="var(--color-set-one-1)" />
              <path d="M9 12L16 8L23 12L16 16L9 12Z" fill="white" opacity="0.7" />
              <path d="M9 16L16 12L23 16L16 20L9 16Z" fill="white" opacity="0.85" />
              <path d="M9 20L16 16L23 20L16 24L9 20Z" fill="white" />
            </svg>
            <span className="text-2xl font-bold text-heading tracking-tight">OpenSys</span>
          </a>

          <nav className="hidden lg:flex items-center gap-8 h-full relative">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group h-full flex items-center">
                <a
                  href="#"
                  className={`flex items-center gap-1 text-[16px] font-semibold transition-colors ${link.label === "Home" ? "text-primary" : "text-heading hover:text-primary"}`}
                >
                  {link.label}
                  {link.hasDropdown && (
                    <svg
                      className="w-4 h-4 ml-0.5 text-content group-hover:text-primary transition-transform duration-300 group-hover:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </a>

                {/* Dropdown Menu */}
                {link.hasDropdown && (
                  <div className="absolute top-[70px] left-0 w-56 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)] rounded-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 z-50">
                    <div className="py-2">
                      <a href="#" className="block px-5 py-2.5 text-[15px] font-medium text-heading hover:text-primary hover:bg-bg-light hover:pl-6 transition-all">Submenu Item 1</a>
                      <a href="#" className="block px-5 py-2.5 text-[15px] font-medium text-heading hover:text-primary hover:bg-bg-light hover:pl-6 transition-all">Submenu Item 2</a>
                      <a href="#" className="block px-5 py-2.5 text-[15px] font-medium text-heading hover:text-primary hover:bg-bg-light hover:pl-6 transition-all">Submenu Item 3</a>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white text-[15px] font-semibold rounded-lg hover:bg-primary-dark transition-colors shadow-sm"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
              Purchase Now
            </a>
          </div>

          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-heading hover:bg-bg-light transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-white">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href="#"
                className="flex items-center justify-between px-3 py-2.5 text-[15px] font-medium text-menu hover:text-primary hover:bg-bg-light rounded-lg transition-colors"
              >
                {link.label}
                {link.hasDropdown && (
                  <svg
                    className="w-3.5 h-3.5 text-content"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </a>
            ))}
            <a
              href="#"
              className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
              Purchase Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
