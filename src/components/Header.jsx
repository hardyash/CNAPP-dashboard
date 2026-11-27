export default function Header({ query, onQuery, title, onOpenDrawer }) {
  return (
    <>
      <header className="top">
        <span className="crumb">Home &gt; <b>Dashboard V2</b></span>
        <input
          className="search"
          type="search"
          aria-label="Search anything"
          placeholder="Search anything..."
          value={query}
          onChange={(e) => onQuery(e.target.value)}
        />
        <span className="pill" />
        <span className="dot" />
        <span className="dot" />
      </header>
      <div className="head">
        <h1>{title}</h1>
        <div className="tools">
          <button className="tb" onClick={onOpenDrawer}>Add Widget +</button>
          <button className="tb sq" aria-label="Refresh" onClick={() => window.location.reload()}>⟳</button>
          <button className="tb sq" aria-label="More options">⋮</button>
          <button className="tb time">◔ Last 2 days ⌄</button>
        </div>
      </div>
    </>
  );
}
