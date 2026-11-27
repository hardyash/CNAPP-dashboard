import WidgetCard from "./WidgetCard.jsx";

export default function CategorySection({ category, onRemove, onAdd }) {
  return (
    <section className="cat" aria-label={category.name}>
      <h2>{category.name}</h2>
      <div className="grid">
        {category.widgets
          .filter((w) => w.active)
          .map((w) => (
            <WidgetCard key={w.id} widget={w} onRemove={() => onRemove(w.id)} />
          ))}
        <button className="add" onClick={onAdd}>
          <span>+ Add Widget</span>
        </button>
      </div>
    </section>
  );
}
