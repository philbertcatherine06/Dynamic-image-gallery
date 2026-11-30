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
            <a href="https://x.com" target="_blank" rel="noreferrer">
              X
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer">
              Pinterest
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
