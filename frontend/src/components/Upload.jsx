import { useState, useRef } from "react"

export default function Upload({ onAnalyze, loading }) {
  const [file, setFile] = useState(null)
  const [jobOffer, setJobOffer] = useState("")
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef()

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped?.type === "application/pdf") setFile(dropped)
  }

  const handleSubmit = () => {
    if (!file) return
    onAnalyze(file, jobOffer)
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Drop zone */}
      <div
        onClick={() => inputRef.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        style={{
          border: `2px dashed ${dragging ? "#8B5CF6" : file ? "#10B981" : "#1F2937"}`,
          borderRadius: 16,
          padding: "48px 24px",
          textAlign: "center",
          cursor: "pointer",
          background: dragging ? "#8B5CF608" : file ? "#10B98108" : "#0D1117",
          transition: "all 0.2s",
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          style={{ display: "none" }}
          onChange={(e) => setFile(e.target.files[0])}
        />
        <div style={{ fontSize: 40, marginBottom: 12 }}>
          {file ? "✅" : "📄"}
        </div>
        <p style={{ color: file ? "#10B981" : "#6B7280", fontSize: 15, fontWeight: 500 }}>
          {file ? file.name : "Arrastra tu CV aquí o haz clic para seleccionarlo"}
        </p>
        {!file && (
          <p style={{ color: "#374151", fontSize: 13, marginTop: 6 }}>Solo PDF · Máximo 5MB</p>
        )}
        {file && (
          <button
            onClick={(e) => { e.stopPropagation(); setFile(null) }}
            style={{
              marginTop: 10, background: "transparent", border: "none",
              color: "#4B5563", cursor: "pointer", fontSize: 13
            }}
          >Cambiar archivo</button>
        )}
      </div>

      {/* Job offer */}
      <div>
        <label style={{ fontSize: 13, color: "#6B7280", display: "block", marginBottom: 8 }}>
          Oferta de trabajo <span style={{ color: "#374151" }}>(opcional pero recomendado)</span>
        </label>
        <textarea
          value={jobOffer}
          onChange={(e) => setJobOffer(e.target.value)}
          placeholder="Pega aquí la descripción de la oferta de trabajo..."
          rows={5}
          style={{
            width: "100%", background: "#0D1117",
            border: "1px solid #1F2937", borderRadius: 12,
            padding: "12px 16px", color: "#E2E8F0",
            fontSize: 14, resize: "vertical", outline: "none",
            fontFamily: "inherit",
          }}
          onFocus={e => e.target.style.borderColor = "#8B5CF6"}
          onBlur={e => e.target.style.borderColor = "#1F2937"}
        />
      </div>

      {/* Button */}
      <button
        onClick={handleSubmit}
        disabled={!file || loading}
        style={{
          background: !file || loading ? "#1F2937" : "linear-gradient(135deg, #8B5CF6, #EC4899)",
          border: "none", borderRadius: 12, padding: "14px",
          color: !file || loading ? "#4B5563" : "#fff",
          fontSize: 15, fontWeight: 700, cursor: !file || loading ? "not-allowed" : "pointer",
          fontFamily: "'Space Grotesk', sans-serif",
          transition: "all 0.2s",
        }}
      >
        {loading ? "Analizando con IA..." : "Analizar CV →"}
      </button>
    </div>
  )
}