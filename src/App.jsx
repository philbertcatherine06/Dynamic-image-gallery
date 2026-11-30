// App is the parent component.
// It stores the search text, filters the images array, then maps cards.

function App() {
  const [searchText, setSearchText] = React.useState('')

  function handleSearchChange(event) {
    setSearchText(event.target.value)
  }

  const search = searchText.toLowerCase()
  const visibleImages = images.filter(function (image) {
    return (
      image.title.toLowerCase().includes(search) ||
      image.description.toLowerCase().includes(search)
    )
  })

  return (
    <>
      <Navbar searchText={searchText} onSearchChange={handleSearchChange} />

      <section id="home" className="home-section">
        <h1>Dynamic Image Gallery</h1>
        <p className="intro">
          Browse landscapes, shores, and night skies. Type a title or place
          in the search bar to find a photo.
        </p>
        {visibleImages.length === 0 ? (
          <p className="no-results">No images match your search.</p>
        ) : (
          <div className="gallery">
            {visibleImages.map(function (image) {
              return (
                <ImageCard
                  key={image.id}
                  url={image.url}
                  title={image.title}
                  description={image.description}
                  likes={image.likes}
                  views={image.views}
                />
              )
            })}
          </div>
        )}
      </section>

      <section id="collection" className="info-section">
        <>
          <h2>Collection</h2>
          <p>
            Ten scenes from mountains, forests, coasts, and deserts. Each card
            has a photo, a short title, and a line about the place.
          </p>
        </>
      </section>

      <section id="story" className="info-section">
        <>
          <h2>Our Story</h2>
          <p>
            Image Gallery started as a simple way to show nature photos in one
            place. The set grew from alpine peaks and misty forests to lakes,
            dunes, and waterfalls.
          </p>
        </>
      </section>

      <section id="connect" className="info-section">
        <>
          <h2>Get in Touch</h2>
          <p>
            Have a photo to share or a question about the collection? Write or
            call us.
          </p>
          <p>Email: hello@imagegallery.local</p>
          <p>Phone: +91 98765 43210</p>
          <p>Address: 6, Gallery Street, Bangalore, India</p>
        </>
      </section>

      <footer className="site-footer">
        <>
          <p className="footer-brand">Image Gallery</p>
          <nav className="footer-nav" aria-label="Footer">
            <a href="#home">Browse</a>
            <a href="#collection">Collection</a>
            <a href="#story">Our Story</a>
            <a href="#connect">Get in Touch</a>
            <a href="#story">Journal</a>
            <a href="#connect">Help</a>
          </nav>
          <p className="footer-social">
            <a
              className="social-link"
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M14.7 10.3 22.4 1.5h-1.8l-6.7 7.6L8.6 1.5H1.5l8.1 11.5L1.5 22.5h1.8l7.1-8.1 5.6 8.1h7.1L14.7 10.3zm-2.5 2.8-.8-1.2L4 2.7h2.8l5.2 7.4.8 1.2 6.9 9.8h-2.8l-5.7-8z"
                />
              </svg>
            </a>
            <a
              className="social-link"
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z"
                />
              </svg>
            </a>
            <a
              className="social-link"
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zM12 10a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm4.6-2.9a.9.9 0 1 1-.9.9.9.9 0 0 1 .9-.9z"
                />
              </svg>
            </a>
            <a
              className="social-link"
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Pinterest"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l2.4-10.1s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.8 1.5 1.8 1.8 0 3.2-1.9 3.2-4.7 0-2.5-1.8-4.2-4.3-4.2-2.9 0-4.6 2.2-4.6 4.4 0 .9.3 1.8.8 2.3a.3.3 0 0 1 .1.3l-.3 1.2c-.1.3-.2.4-.5.2-1.4-.7-2.3-2.7-2.3-4.4 0-3.6 2.6-6.9 7.5-6.9 3.9 0 7 2.8 7 6.5 0 3.9-2.4 7-5.8 7-1.1 0-2.2-.6-2.6-1.3l-.7 2.7c-.3 1-1 2.2-1.5 3A10 10 0 1 0 12 2z"
                />
              </svg>
            </a>
          </p>
          <p className="footer-legal">
            © 2026 Image Gallery · Guidelines · Privacy · Cookies
          </p>
          <p className="footer-meta">Careers · Topics · Places · Guides</p>
        </>
      </footer>
    </>
  )
}
