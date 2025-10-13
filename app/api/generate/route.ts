import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "https://nanobanana.app",
    "X-Title": "Nano Banana",
  },
  timeout: 60000, // 60 seconds timeout
  maxRetries: 2, // Retry twice on failure
})

export async function POST(request: NextRequest) {
  try {
    const { image, prompt } = await request.json()

    if (!image || !prompt) {
      return NextResponse.json({ error: "Image and prompt are required" }, { status: 400 })
    }

    console.log("Generating image with prompt:", prompt.substring(0, 50))
    console.log("Image size:", Math.round(image.length / 1024), "KB")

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

    console.log("API response received")
    console.log("Full completion object:", JSON.stringify(completion, null, 2).substring(0, 2000))

    const message = completion.choices[0].message
    console.log("Message object:", JSON.stringify(message, null, 2).substring(0, 1000))

    // Extract generated images from the response
    let generatedImages: string[] = []
    let textContent = ""
    
    // Method 1: Check for images field in message
    if ((message as any).images) {
      const rawImages = (message as any).images
      console.log("Raw images type:", typeof rawImages, Array.isArray(rawImages))
      
      if (Array.isArray(rawImages)) {
        generatedImages = rawImages.map((img: any) => {
          // If it's already a string, use it directly
          if (typeof img === 'string') {
            return img
          }
          // Gemini format: { type: "image_url", image_url: { url: "data:..." } }
          if (img.image_url && img.image_url.url) {
            return img.image_url.url
          }
          // If it's an object with url or data property
          if (img.url) {
            return img.url
          }
          if (img.data) {
            return img.data
          }
          // If it's an object with base64 data
          if (img.b64_json) {
            return `data:image/png;base64,${img.b64_json}`
          }
          console.warn("Unknown image format:", JSON.stringify(img).substring(0, 200))
          return ''
        }).filter(Boolean)
      }
    }
    
    // Method 2: Check if content is an array with image items
    if (Array.isArray(message.content)) {
      console.log("Content is array with", message.content.length, "items")
      message.content.forEach((item: any, index: number) => {
        console.log(`Content[${index}] type:`, item.type)
        if (item.type === 'image_url' || item.type === 'image') {
          const imageUrl = item.image_url?.url || item.url || item.data
          if (imageUrl) {
            generatedImages.push(imageUrl)
          }
        } else if (item.type === 'text') {
          textContent += item.text || ''
        }
      })
    } else if (typeof message.content === 'string') {
      textContent = message.content
    }

    console.log("Processed images count:", generatedImages.length)
    if (generatedImages.length > 0) {
      console.log("First image preview:", generatedImages[0].substring(0, 100))
      console.log("First image starts with 'data:':", generatedImages[0].startsWith('data:'))
    }
    console.log("Text content:", textContent?.substring(0, 100))

    return NextResponse.json({
      images: generatedImages,
      text: textContent,
    })
  } catch (error: any) {
    console.error("Error generating image:", error)
    console.error("Error details:", {
      message: error.message,
      code: error.code,
      status: error.status,
      cause: error.cause,
    })

    let errorMessage = "Failed to generate image"

    if (error.code === "ECONNRESET" || error.message?.includes("Connection error")) {
      errorMessage = "Network connection error. Please check your internet connection and try again."
    } else if (error.code === "ETIMEDOUT") {
      errorMessage = "Request timed out. The image may be too large. Try a smaller image."
    } else if (error.status === 401) {
      errorMessage = "Invalid API key. Please check your OpenRouter API key."
    } else if (error.status === 429) {
      errorMessage = "Rate limit exceeded. Please try again later."
    } else if (error.message) {
      errorMessage = error.message
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: error.status || 500 }
    )
  }
}
