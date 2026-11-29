// Navbar is a reusable child component.
// On phones, the links open in a slide-out menu.

function Navbar(props) {
  const [menuOpen, setMenuOpen] = React.useState(false)

  function toggleMenu() {
    setMenuOpen(!menuOpen)
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <>
        <p className="navbar-brand">Image Gallery</p>

        <label className="search-box">
          <svg
            className="search-icon"
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7"></circle>
            <line x1="16.5" y1="16.5" x2="22" y2="22"></line>
          </svg>
          <input
            className="navbar-search"
            type="search"
            placeholder="Search images"
            value={props.searchText}
            onChange={props.onSearchChange}
          />
        </label>

        <button
          className="menu-toggle"
          type="button"
          onClick={toggleMenu}
          aria-label="Open menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {menuOpen ? (
          <button
            className="menu-overlay"
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
          ></button>
        ) : null}

        <ul className={menuOpen ? 'navbar-links open' : 'navbar-links'}>
          <li className="menu-close-item">
            <button
              className="menu-close"
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              ×
            </button>
          </li>
          <li>
            <a href="#home" onClick={closeMenu}>
              Home
            </a>
          </li>
          <li>
            <a href="#collection" onClick={closeMenu}>
              Collection
            </a>
          </li>
          <li>
            <a href="#story" onClick={closeMenu}>
              Our Story
            </a>
          </li>
          <li>
            <a href="#connect" onClick={closeMenu}>
              Get in Touch
            </a>
          </li>
        </ul>
      </>
    </nav>
  )
}
