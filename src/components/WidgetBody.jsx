import { SEVERITY_COLORS } from "../data/config.js";

function Donut({ widget }) {
  const R = 40;
  const C = 2 * Math.PI * R;
  const sum = widget.items.reduce((s, i) => s + i.value, 0);
  let offset = 0;
  return (
    <div className="donut">
      <svg viewBox="0 0 100 100" role="img" aria-label={widget.name}>
        <g transform="rotate(-90 50 50)">
          {widget.items.map((i) => {
            const len = (i.value / sum) * C;
            const circle = (
              <circle key={i.label} cx="50" cy="50" r={R} fill="none" stroke={i.color}
                strokeWidth="16" strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-offset} />
            );
            offset += len;
            return circle;
          })}
        </g>
        <text x="50" y="49" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">
          {widget.total.toLocaleString()}
        </text>
        <text x="50" y="60" textAnchor="middle" fontSize="7" fill="#6b7587">Total</text>
      </svg>
      <div className="legend">
        {widget.items.map((i) => (
          <span key={i.label}><i style={{ background: i.color }} />{i.label} ({i.value.toLocaleString()})</span>
        ))}
      </div>
    </div>
  );
}

function SeverityBar({ widget }) {
  return (
    <div>
      <div className="big">{widget.total.toLocaleString()}<small>{widget.label}</small></div>
      <div className="bar">
        {widget.items.map((i) => (
          <span key={i.label} style={{ flex: i.value, background: SEVERITY_COLORS[i.label] }} />
        ))}
      </div>
      <div className="lgs">
        {widget.items.map((i) => (
          <span className="lg" key={i.label}>
            <i style={{ background: SEVERITY_COLORS[i.label] }} />{i.label} ({i.value.toLocaleString()})
          </span>
        ))}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="empty">
      <svg width="40" height="34" viewBox="0 0 40 34" fill="none" stroke="#b7bfce" strokeWidth="1.6">
        <path d="M3 31h34M9 31V19M16 31V12M23 31V21M30 31V7" />
        <path d="M6 14l9-6 8 6 11-9" />
      </svg>
      No Graph data available!
    </div>
  );
}

export default function WidgetBody({ widget }) {
  switch (widget.type) {
    case "donut": return <Donut widget={widget} />;
    case "bar": return <SeverityBar widget={widget} />;
    case "empty": return <EmptyState />;
    default: return <p className="txt">{widget.text}</p>;
  }
}
