type ServerErrorProps = {
  error: {
    message: string
  }
}

export default function ServerError({ error }: ServerErrorProps) {
  return (
    <main>
      <h1>Server error</h1>
      <p>{error.message}</p>
    </main>
  )
}
