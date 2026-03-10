"use client"

import { useState } from "react"

export default function Home() {

  const [prompt, setPrompt] = useState("")
  const [response, setResponse] = useState("")

  async function sendPrompt() {

    const res = await fetch("/api/prompt", {
      method: "POST",
      body: JSON.stringify({ prompt })
    })

    const data = await res.json()

    setResponse(data.reply)
  }

  return (
    <div style={{padding:40}}>

      <h1>AI Prompt Playground</h1>

      <textarea
        rows={5}
        value={prompt}
        onChange={(e)=>setPrompt(e.target.value)}
        placeholder="Ask something..."
      />

      <br/>

      <button onClick={sendPrompt}>
        Generate
      </button>

      <h3>Response</h3>

      <p>{response}</p>

    </div>
  )
}