// ImageCard is a reusable child component.
// It receives one image's data through props: url, title, description.

function ImageCard(props) {
  return (
    <article className="card">
      {/*
        Fragment groups the image and text without wrapping them in a div.
        article is the real card in the DOM (needed for layout and hover).
      */}
      <>
        <img className="card-image" src={props.url} alt={props.title} />
        <h2 className="card-title">{props.title}</h2>
        <p className="card-text">{props.description}</p>
      </>
    </article>
  )
}
