import { useState } from "react";

const shortName = (n) => n.replace(" Dashboard", "").replace(":", "");

export default function PersonalizeDrawer({ categories, onClose, onApply }) {
  const [tab, setTab] = useState(categories[0].id);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(
    () => new Set(categories.flatMap((c) => c.widgets.filter((w) => w.active).map((w) => w.id)))
  );

  const toggle = (id) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const term = query.trim().toLowerCase();
  const list = term
    ? categories.flatMap((c) =>
        c.widgets.filter((w) => w.name.toLowerCase().includes(term)).map((w) => ({ ...w, categoryName: c.name }))
      )
    : categories.find((c) => c.id === tab).widgets;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="panel" role="dialog" aria-label="Add widget" onClick={(e) => e.stopPropagation()}>
        <div className="ph">Add Widget<button aria-label="Close" onClick={onClose}>×</button></div>
        <div className="pb">
          <p>Personalise your dashboard by selecting the following widgets</p>
          <input
            className="search drawer-search"
            placeholder="Search all widgets"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {!term && (
            <div className="tabs" role="tablist">
              {categories.map((c) => (
                <button key={c.id} role="tab" aria-selected={c.id === tab} className="tab" onClick={() => setTab(c.id)}>
                  {shortName(c.name)}
                </button>
              ))}
            </div>
          )}
          {list.length === 0 && <p>No widget matches “{query}”.</p>}
          {list.map((w) => (
            <label className="chk" key={w.id}>
              <input type="checkbox" checked={selected.has(w.id)} onChange={() => toggle(w.id)} />
              <span>{w.name}{w.categoryName && <small>{shortName(w.categoryName)}</small>}</span>
            </label>
          ))}
        </div>
        <div className="pf">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn p" onClick={() => { onApply(selected); onClose(); }}>Confirm</button>
        </div>
      </div>
    </div>
  );
}
