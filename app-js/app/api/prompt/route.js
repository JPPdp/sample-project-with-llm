import Groq from "groq-sdk"
import { supabase } from "@/lib/supabase"

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
})

export async function POST(req) {
  const { prompt } = await req.json()

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: "You are a helpful AI assistant." },
      { role: "user", content: prompt }
    ]
  })

  const reply = completion.choices[0].message.content

  await supabase.from("prompts").insert({
    prompt,
    response: reply
  })

  return Response.json({ reply })
}