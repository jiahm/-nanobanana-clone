import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "https://nanobanana.app",
    "X-Title": "Nano Banana",
  },
})

export async function POST(request: NextRequest) {
  try {
    const { image, prompt } = await request.json()

    if (!image || !prompt) {
      return NextResponse.json({ error: "Image and prompt are required" }, { status: 400 })
    }

    // Call OpenRouter API with Gemini 2.5 Flash Image
    // Enable image generation by setting modalities
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.5-flash-image-preview",
      modalities: ["image", "text"], // Enable image generation
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: prompt,
            },
            {
              type: "image_url",
              image_url: {
                url: image, // Base64 data URL
              },
            },
          ],
        },
      ],
    } as any) // TypeScript workaround for modalities field

    const message = completion.choices[0].message

    // Extract generated images from the response
    const generatedImages = (message as any).images || []
    const textContent = message.content || ""

    return NextResponse.json({
      images: generatedImages,
      text: textContent,
    })
  } catch (error) {
    console.error("Error generating image:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate image" },
      { status: 500 }
    )
  }
}
