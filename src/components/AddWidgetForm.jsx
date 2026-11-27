import { useState } from "react";

export default function AddWidgetForm({ category, onClose, onAdd }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const submit = () => {
    onAdd(name.trim(), text.trim() || "Random widget text for this assignment.");
    onClose();
  };

  return (
    <div className="overlay c" onClick={onClose}>
      <div className="modal" role="dialog" aria-label="Add widget" onClick={(e) => e.stopPropagation()}>
        <div className="ph">
          Add widget to {category.name.replace(":", "")}
          <button aria-label="Close" onClick={onClose}>×</button>
        </div>
        <div className="pb">
          <label className="field">Widget name
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Open ports by host" />
          </label>
          <label className="field">Widget text
            <textarea rows="3" value={text} onChange={(e) => setText(e.target.value)} placeholder="Any random text works" />
          </label>
        </div>
        <div className="pf">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn p" disabled={!name.trim()} onClick={submit}>Add widget</button>
        </div>
      </div>
    </div>
  );
}
