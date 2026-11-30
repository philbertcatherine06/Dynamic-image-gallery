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
                    {/* Standard heart: two round tops and a point at the bottom */}
                    <path
                      fill="currentColor"
                      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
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
