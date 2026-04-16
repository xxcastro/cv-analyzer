export default function Results({ result, onReset }) {
  const scoreColor = result.score >= 75 ? "#10B981" : result.score >= 50 ? "#F59E0B" : "#F43F5E"

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* Score */}
      <div style={{
        background: "#0D1117", border: `1px solid ${scoreColor}44`,
        borderRadius: 16, padding: 24, textAlign: "center",
        boxShadow: `0 0 32px ${scoreColor}18`
      }}>
        <p style={{ color: "#4B5563", fontSize: 13, marginBottom: 8 }}>Puntuación del CV</p>
        <div style={{
          fontSize: 72, fontWeight: 800,
          fontFamily: "'Space Grotesk', sans-serif", color: scoreColor
        }}>{result.score}</div>
        <div style={{ height: 8, background: "#1F2937", borderRadius: 8, marginTop: 16, overflow: "hidden" }}>
          <div style={{
            height: "100%", width: `${result.score}%`,
            background: `linear-gradient(90deg, ${scoreColor}, ${scoreColor}88)`,
            borderRadius: 8, transition: "width 1s ease"
          }} />
        </div>
        <p style={{ color: "#6B7280", fontSize: 14, marginTop: 16, lineHeight: 1.6 }}>
          {result.resumen}
        </p>
      </div>

      {/* Match oferta */}
      {result.match_oferta && (
        <div style={{
          background: "#0D1117", border: "1px solid #8B5CF644",
          borderRadius: 16, padding: 20
        }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 700, color: "#8B5CF6", marginBottom: 10 }}>
            🎯 Match con la oferta
          </h3>
          <p style={{ color: "#94A3B8", fontSize: 14, lineHeight: 1.6 }}>{result.match_oferta}</p>
        </div>
      )}

      {/* Fortalezas y debilidades */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card title="✅ Fortalezas" items={result.fortalezas} color="#10B981" />
        <Card title="⚠️ Debilidades" items={result.debilidades} color="#F59E0B" />
      </div>

      {/* Sugerencias */}
      <Card title="💡 Sugerencias de mejora" items={result.sugerencias} color="#6366F1" full />

      {/* Reset */}
      <button
        onClick={onReset}
        style={{
          background: "transparent", border: "1px solid #1F2937",
          borderRadius: 12, padding: "12px",
          color: "#6B7280", fontSize: 14, cursor: "pointer",
          fontFamily: "inherit", transition: "all 0.2s"
        }}
        onMouseEnter={e => e.target.style.borderColor = "#374151"}
        onMouseLeave={e => e.target.style.borderColor = "#1F2937"}
      >
        ← Analizar otro CV
      </button>
    </div>
  )
}

function Card({ title, items, color, full }) {
  return (
    <div style={{
      background: "#0D1117",
      border: `1px solid ${color}33`,
      borderRadius: 16, padding: 20,
      gridColumn: full ? "1 / -1" : "auto"
    }}>
      <h3 style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: 14, fontWeight: 700,
        color: color, marginBottom: 12
      }}>{title}</h3>
      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
        {items.map((item, i) => (
          <li key={i} style={{
            fontSize: 13, color: "#94A3B8", lineHeight: 1.5,
            paddingLeft: 16, position: "relative"
          }}>
            <span style={{ position: "absolute", left: 0, color: color }}>›</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}