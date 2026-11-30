// ImageCard is a reusable child component.
// It receives one image's data through props: url, title, description.
// Optional likes and views show a heart and eye on the first two rows.

function ImageCard(props) {
  const showStats = props.likes != null && props.views != null

  return (
    <article className="card">
      <>
        <div className="card-media">
          <img className="card-image" src={props.url} alt={props.title} />
          {showStats ? (
            <div className="card-stats">
              <>
                <span className="stat" title="Likes">
                  <svg
                    className="stat-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="currentColor"
                      d="M12 21s-6.7-4.35-9.33-8.4C.7 9.7 2.2 6 5.5 6c1.9 0 3.1 1.1 3.9 2.2C10.2 7.1 11.4 6 13.3 6c3.3 0 4.8 3.7 2.83 6.6C18.7 16.65 12 21 12 21z"
                    />
                  </svg>
                  {props.likes}
                </span>
                <span className="stat" title="Views">
                  <svg
                    className="stat-icon eye"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="currentColor"
                      d="M12 5c-5 0-9.27 3.11-11 7.5C2.73 16.89 7 20 12 20s9.27-3.11 11-7.5C21.27 8.11 17 5 12 5zm0 12.5A5 5 0 1 1 12 7.5a5 5 0 0 1 0 10zm0-2.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"
                    />
                  </svg>
                  {props.views}
                </span>
              </>
            </div>
          ) : null}
        </div>
        <h2 className="card-title">{props.title}</h2>
        <p className="card-text">{props.description}</p>
      </>
    </article>
  )
}
