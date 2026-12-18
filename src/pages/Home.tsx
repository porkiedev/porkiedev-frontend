export default function Home() {
  return (
    <section>
      <p className="status">
        <span className="status-dot" aria-hidden="true" />
        not for public use
      </p>
      <h1 className="prompt">This domain currently serves no public purpose.</h1>
      <p className="lede">
        Please disregard. It is primarily used for development and home lab
        purposes.
      </p>
    </section>
  );
}
