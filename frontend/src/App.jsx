import { useState } from "react"
import Upload from "./components/Upload"
import Results from "./components/Results"

export default function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleAnalyze = async (file, jobOffer) => {
    setLoading(true)
    setError("")
    setResult(null)

    const formData = new FormData()
    formData.append("file", file)
    formData.append("job_offer", jobOffer)

    try {
      const res = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        body: formData,
      })
      const data = await res.json()
      if (data.error) {
        setError(data.error)
      } else {
        setResult(data)
      }
    } catch (e) {
      setError("Error conectando con el servidor. ¿Está el backend corriendo?")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080B10",
      color: "#E2E8F0",
      fontFamily: "'DM Sans', sans-serif",
      padding: "40px 20px"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Space+Grotesk:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(28px, 5vw, 42px)",
            fontWeight: 800,
            background: "linear-gradient(135deg, #fff 0%, #94A3B8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 8
          }}>CV Analyzer</h1>
          <p style={{ color: "#4B5563", fontSize: 15 }}>
            Sube tu CV y obtén un análisis detallado con IA
          </p>
        </div>

        {!result && (
          <Upload onAnalyze={handleAnalyze} loading={loading} />
        )}

        {error && (
          <div style={{
            background: "#1A0A0A", border: "1px solid #F43F5E44",
            borderRadius: 12, padding: "14px 18px",
            color: "#F43F5E", fontSize: 14, marginTop: 16
          }}>
            ⚠️ {error}
          </div>
        )}

        {result && (
          <Results result={result} onReset={() => setResult(null)} />
        )}
      </div>
    </div>
  )
}