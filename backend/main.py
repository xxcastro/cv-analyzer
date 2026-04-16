from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import fitz
import os
from groq import Groq

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def extract_text_from_pdf(file_bytes: bytes) -> str:
    doc = fitz.open(stream=file_bytes, filetype="pdf")
    text = ""
    for page in doc:
        text += page.get_text()
    return text.strip()

def analyze_cv(cv_text: str, job_offer: str = "") -> dict:
    if job_offer:
        prompt = f"""Analiza este CV comparándolo con la siguiente oferta de trabajo.

OFERTA DE TRABAJO:
{job_offer}

CV:
{cv_text}

Responde SOLO con un JSON válido con esta estructura exacta:
{{
  "score": <número del 0 al 100>,
  "resumen": "<resumen breve del perfil en 2-3 frases>",
  "fortalezas": ["<fortaleza 1>", "<fortaleza 2>", "<fortaleza 3>"],
  "debilidades": ["<debilidad 1>", "<debilidad 2>", "<debilidad 3>"],
  "sugerencias": ["<sugerencia 1>", "<sugerencia 2>", "<sugerencia 3>"],
  "match_oferta": "<explicación de qué tan bien encaja el CV con la oferta>"
}}"""
    else:
        prompt = f"""Analiza este CV de forma profesional.

CV:
{cv_text}

Responde SOLO con un JSON válido con esta estructura exacta:
{{
  "score": <número del 0 al 100>,
  "resumen": "<resumen breve del perfil en 2-3 frases>",
  "fortalezas": ["<fortaleza 1>", "<fortaleza 2>", "<fortaleza 3>"],
  "debilidades": ["<debilidad 1>", "<debilidad 2>", "<debilidad 3>"],
  "sugerencias": ["<sugerencia 1>", "<sugerencia 2>", "<sugerencia 3>"],
  "match_oferta": null
}}"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3,
        max_tokens=1000,
    )

    import json
    raw = response.choices[0].message.content
    clean = raw.strip().removeprefix("```json").removeprefix("```").removesuffix("```").strip()
    return json.loads(clean)

@app.get("/")
def root():
    return {"message": "CV Analyzer API funcionando"}

@app.post("/analyze")
async def analyze(
    file: UploadFile = File(...),
    job_offer: str = Form(default="")
):
    if not file.filename.endswith(".pdf"):
        return {"error": "Solo se aceptan archivos PDF"}

    contents = await file.read()

    if len(contents) > 5 * 1024 * 1024:
        return {"error": "El archivo no puede superar 5MB"}

    cv_text = extract_text_from_pdf(contents)

    if not cv_text:
        return {"error": "No se pudo extraer texto del PDF"}

    result = analyze_cv(cv_text, job_offer)
    return result