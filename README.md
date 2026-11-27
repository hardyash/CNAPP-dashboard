# CNAPP Dashboard

A dynamic dashboard built with **React + Vite**. Categories and widgets are generated from a JSON config, and widgets can be added, removed, personalised and searched.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

Other commands:

```bash
npm run build     # production build in /dist
npm run preview   # serve the production build
```

## Features

- **Dynamic JSON structure** – `src/data/config.js` defines categories, and each category holds its widgets. The UI is rendered entirely from this file.
- **Add widget** – the "+ Add Widget" card in a category opens a form (widget name + text) and appends the widget to that category.
- **Remove widget** – the × icon on a widget removes it from the dashboard.
- **Personalise** – the header "Add Widget +" button opens a drawer with category tabs and checkboxes to show or hide any widget. Changes apply on **Confirm**.
- **Search** – the top search box lists every widget (including hidden ones) with Add/Remove buttons. The drawer also has a search across all widgets.
- **Local state management** – `useReducer` in `src/state/dashboardReducer.js`.
- **Placeholder content** – new widgets use the text you enter (or a default placeholder).

## Project structure

```
src/
  main.jsx
  App.jsx
  styles.css
  data/config.js                 # dashboard JSON schema + sample data
  state/dashboardReducer.js      # ADD / REMOVE / TOGGLE / APPLY actions
  components/
    Header.jsx
    CategorySection.jsx
    WidgetCard.jsx
    WidgetBody.jsx               # donut, severity bar, empty and text widgets
    AddWidgetForm.jsx
    PersonalizeDrawer.jsx
    SearchResults.jsx
```

## JSON schema

```json
{
  "name": "CNAPP Dashboard",
  "categories": [
    {
      "id": "cspm",
      "name": "CSPM Executive Dashboard",
      "widgets": [
        { "id": "w1", "name": "Cloud Accounts", "type": "donut", "active": true,
          "total": 2, "items": [{ "label": "Connected", "value": 2, "color": "#4f7cff" }] }
      ]
    }
  ]
}
```

Widget `type` is one of `donut`, `bar`, `empty` or `text`. `active` controls whether the widget is shown on the dashboard.

## Notes

The Medium, Low and Unknown counts in the severity bars are sample values.
