import WidgetBody from "./WidgetBody.jsx";

export default function WidgetCard({ widget, onRemove }) {
  return (
    <article className="card">
      <button className="x" aria-label={"Remove " + widget.name} onClick={onRemove}>×</button>
      <h3>{widget.name}</h3>
      <WidgetBody widget={widget} />
    </article>
  );
}
