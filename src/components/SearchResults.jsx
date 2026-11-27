export default function SearchResults({ query, results, onToggle }) {
  return (
    <section>
      <p className="msg">
        {results.length} widget{results.length === 1 ? "" : "s"} found for “{query}”
      </p>
      {results.map((w) => (
        <div className="res" key={w.id}>
          <div>
            <b>{w.name}</b>
            <br />
            <small>{w.category.name.replace(":", "")} · {w.active ? "On dashboard" : "Hidden"}</small>
          </div>
          <button className="btn" onClick={() => onToggle(w.category.id, w.id)}>
            {w.active ? "Remove" : "Add"}
          </button>
        </div>
      ))}
    </section>
  );
}
