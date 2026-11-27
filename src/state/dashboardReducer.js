const updateCategory = (state, catId, fn) =>
  state.map((c) => (c.id === catId ? { ...c, widgets: fn(c.widgets) } : c));

export function dashboardReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return updateCategory(state, action.cat, (widgets) => [
        ...widgets,
        { id: "w" + Date.now(), name: action.name, type: "text", text: action.text, active: true },
      ]);
    case "REMOVE":
      return updateCategory(state, action.cat, (widgets) =>
        widgets.map((w) => (w.id === action.id ? { ...w, active: false } : w))
      );
    case "TOGGLE":
      return updateCategory(state, action.cat, (widgets) =>
        widgets.map((w) => (w.id === action.id ? { ...w, active: !w.active } : w))
      );
    case "APPLY": // action.ids: Set of widget ids that should be visible
      return state.map((c) => ({
        ...c,
        widgets: c.widgets.map((w) => ({ ...w, active: action.ids.has(w.id) })),
      }));
    default:
      return state;
  }
}
