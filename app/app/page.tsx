"use client"

import { useState } from "react"

export default function Home() {

  const [prompt, setPrompt] = useState<string>("")
  const [response, setResponse] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)

  async function sendPrompt() {

    setLoading(true)

    const res = await fetch("/api/prompt", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ prompt })
    })

    const data = await res.json()

    setResponse(data.reply)
    setLoading(false)
  }

  return (
    <main style={{ padding: "40px", fontFamily: "sans-serif" }}>

      <h1>AI Prompt Playground</h1>

      <textarea
        rows={5}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Ask something..."
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <br />

      <button onClick={sendPrompt}>
        {loading ? "Generating..." : "Generate"}
      </button>

      <h3 style={{ marginTop: "30px" }}>Response</h3>

      <p>{response}</p>

    </main>
  )
}