function Header({ darkMode, setDarkMode, menuOpen, setMenuOpen }) {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white dark:border-white/10 dark:bg-gray-900">
      <div className="container flex items-center justify-between py-4">
        <a href="#home" className="flex items-center gap-2 text-xl font-bold">
          <img
            src="/images/apple-touch-icon.webp"
            alt="MyApp logo"
            className="h-10 w-10 object-contain"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <span>MyApp</span>
        </a>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 font-medium">
            <li>
              <a href="#home" className="hover:text-blue-600">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-blue-600">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-blue-600">
                Services
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-blue-600">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            className="h-10 w-10 rounded-lg border border-black/10 dark:border-white/10"
            aria-label="Toggle theme"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <button
            type="button"
            className="flex flex-col gap-1 md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span className="inline-block h-0.5 w-5 rounded-xl bg-black/80 dark:bg-white/80"></span>
            <span className="inline-block h-0.5 w-5 rounded-xl bg-black/80 dark:bg-white/80"></span>
            <span className="inline-block h-0.5 w-5 rounded-xl bg-black/80 dark:bg-white/80"></span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          <div className="border-t border-black/5 bg-white dark:border-white/10 dark:bg-gray-900 md:hidden">
            <div className="container py-4">
              <ul className="flex flex-col gap-4 font-medium">
                <li>
                  <a href="#home" onClick={() => setMenuOpen(false)}>
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" onClick={() => setMenuOpen(false)}>
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" onClick={() => setMenuOpen(false)}>
                    Services
                  </a>
                </li>
                <li>
                  <a href="#contact" onClick={() => setMenuOpen(false)}>
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="fixed inset-0 top-[73px] bg-black/10 backdrop-blur-sm md:hidden"
            onClick={() => setMenuOpen(false)}
          ></div>
        </>
      )}
    </header>
  );
}

export default Header;