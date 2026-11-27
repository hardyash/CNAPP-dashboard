import { useMemo, useReducer, useState } from "react";
import { CONFIG } from "./data/config.js";
import { dashboardReducer } from "./state/dashboardReducer.js";
import Header from "./components/Header.jsx";
import CategorySection from "./components/CategorySection.jsx";
import SearchResults from "./components/SearchResults.jsx";
import AddWidgetForm from "./components/AddWidgetForm.jsx";
import PersonalizeDrawer from "./components/PersonalizeDrawer.jsx";

export default function App() {
  const [categories, dispatch] = useReducer(dashboardReducer, CONFIG.categories);
  const [query, setQuery] = useState("");
  const [addingTo, setAddingTo] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const term = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!term) return null;
    return categories.flatMap((c) =>
      c.widgets
        .filter((w) => (w.name + " " + (w.text || "")).toLowerCase().includes(term))
        .map((w) => ({ ...w, category: c }))
    );
  }, [term, categories]);

  return (
    <>
      <Header query={query} onQuery={setQuery} title={CONFIG.name} onOpenDrawer={() => setDrawerOpen(true)} />
      <main>
        {results ? (
          <SearchResults query={query} results={results} onToggle={(cat, id) => dispatch({ type: "TOGGLE", cat, id })} />
        ) : (
          categories.map((c) => (
            <CategorySection
              key={c.id}
              category={c}
              onRemove={(id) => dispatch({ type: "REMOVE", cat: c.id, id })}
              onAdd={() => setAddingTo(c)}
            />
          ))
        )}
      </main>
      {addingTo && (
        <AddWidgetForm
          category={addingTo}
          onClose={() => setAddingTo(null)}
          onAdd={(name, text) => dispatch({ type: "ADD", cat: addingTo.id, name, text })}
        />
      )}
      {drawerOpen && (
        <PersonalizeDrawer
          categories={categories}
          onClose={() => setDrawerOpen(false)}
          onApply={(ids) => dispatch({ type: "APPLY", ids })}
        />
      )}
    </>
  );
}
