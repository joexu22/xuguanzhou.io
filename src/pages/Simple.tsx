export function Thanks() {
  return (
    <>
      <h1 style={{ textAlign: 'center' }}>Thanks!</h1>
      <p className="text-center">
        <a href="/">Back to home</a>
      </p>
    </>
  )
}

export function NotFound() {
  return (
    <>
      <h1 style={{ textAlign: 'center' }}>404</h1>
      <br />
      <div className="text-center">
        <h2>!! Oh My !!</h2>
        <h3>This page does not exist</h3>
      </div>
    </>
  )
}
