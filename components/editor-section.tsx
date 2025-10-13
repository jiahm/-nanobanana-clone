"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Upload, ImageIcon, Wand2, Loader2 } from "lucide-react"

export function EditorSection() {
  const [prompt, setPrompt] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [generatedImages, setGeneratedImages] = useState<string[]>([])
  const [generatedText, setGeneratedText] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Check file size (10MB max)
      if (file.size > 10 * 1024 * 1024) {
        setError("Image size must be less than 10MB")
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
        setError(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGenerate = async () => {
    if (!uploadedImage) {
      setError("Please upload an image first")
      return
    }

    if (!prompt.trim()) {
      setError("Please enter a prompt")
      return
    }

    setIsLoading(true)
    setError(null)
    setGeneratedImages([])
    setGeneratedText(null)

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: uploadedImage,
          prompt: prompt,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate")
      }

      // Handle the response with images and text
      if (data.images && data.images.length > 0) {
        // Process images to ensure they have proper data URI format
        const processedImages = data.images.map((img: string) => {
          // If it's already a data URI, use it as is
          if (img.startsWith('data:')) {
            return img
          }
          // If it's base64 without prefix, add the data URI prefix
          // Assume PNG format if not specified
          return `data:image/png;base64,${img}`
        })
        setGeneratedImages(processedImages)
        console.log("Processed images:", processedImages.length)
      }
      if (data.text) {
        setGeneratedText(data.text)
      }

      // If no images were generated, show an error
      if (!data.images || data.images.length === 0) {
        setError("No images were generated. The model may not support image generation for this prompt.")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="editor" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 bg-banana-yellow/20 text-foreground border-banana-yellow/30">
            Get Started
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Try The AI Editor</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
            commands.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Prompt Engine */}
          <Card className="p-6 border-2 border-banana-yellow/20">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-banana-yellow flex items-center justify-center">
                <Wand2 className="h-4 w-4 text-foreground" />
              </div>
              <h3 className="font-semibold text-lg">Prompt Engine</h3>
            </div>

            <p className="text-sm text-muted-foreground mb-4">Transform your image with AI-powered editing</p>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Batch Processing{" "}
                  <Badge variant="secondary" className="ml-2 bg-banana-yellow text-foreground">
                    NEW
                  </Badge>
                </label>
                <p className="text-xs text-muted-foreground mb-2">
                  Enable batch mode to process multiple images at once
                </p>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Reference Image {uploadedImage ? "1" : "0"}/9</label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-banana-yellow/50 transition-colors cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                    disabled={isLoading}
                  />
                  <label htmlFor="image-upload" className="cursor-pointer">
                    {uploadedImage ? (
                      <div className="space-y-2">
                        <img
                          src={uploadedImage}
                          alt="Preview"
                          className="max-h-32 mx-auto rounded-lg object-cover"
                        />
                        <p className="text-xs text-muted-foreground">Click to change image</p>
                      </div>
                    ) : (
                      <>
                        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm font-medium">Add Image</p>
                        <p className="text-xs text-muted-foreground">Max 10MB</p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Main Prompt</label>
                <Textarea
                  placeholder="A futuristic city powered by nano-technology, golden hour lighting, ultra detailed..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[100px] resize-none"
                  disabled={isLoading}
                />
              </div>

              {error && (
                <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg">
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              <Button
                className="w-full bg-banana-yellow text-foreground hover:bg-banana-dark"
                onClick={handleGenerate}
                disabled={isLoading || !uploadedImage || !prompt.trim()}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="h-4 w-4 mr-2" />
                    Generate Now
                  </>
                )}
              </Button>
            </div>
          </Card>

          {/* Output Gallery */}
          <Card className="p-6 border-2 border-border">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center">
                <ImageIcon className="h-4 w-4" />
              </div>
              <h3 className="font-semibold text-lg">Output Gallery</h3>
            </div>

            <p className="text-sm text-muted-foreground mb-4">Your ultra-fast AI creations appear instantly here</p>

            <div className="border-2 border-dashed border-border rounded-lg aspect-square flex items-center justify-center bg-muted/30 overflow-auto">
              {isLoading ? (
                <div className="text-center">
                  <Loader2 className="h-16 w-16 mx-auto mb-4 text-banana-yellow animate-spin" />
                  <p className="font-medium text-muted-foreground">Generating your image...</p>
                  <p className="text-sm text-muted-foreground">This may take a few moments</p>
                </div>
              ) : generatedImages.length > 0 ? (
                <div className="w-full h-full p-4 overflow-auto">
                  <div className="grid gap-4">
                    {generatedImages.map((imageData, index) => (
                      <div key={index} className="space-y-2">
                        <img
                          src={imageData}
                          alt={`Generated ${index + 1}`}
                          className="w-full rounded-lg border border-border"
                        />
                      </div>
                    ))}
                    {generatedText && (
                      <div className="mt-4 p-3 bg-secondary/50 rounded-lg">
                        <p className="text-sm whitespace-pre-wrap">{generatedText}</p>
                      </div>
                    )}
                  </div>
                </div>
              ) : uploadedImage ? (
                <div className="text-center p-4">
                  <img
                    src={uploadedImage}
                    alt="Preview"
                    className="max-w-full max-h-full object-contain rounded-lg mb-4"
                  />
                  <p className="font-medium text-muted-foreground">Image uploaded!</p>
                  <p className="text-sm text-muted-foreground">Enter a prompt and click Generate Now</p>
                </div>
              ) : (
                <div className="text-center">
                  <ImageIcon className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
                  <p className="font-medium text-muted-foreground">Ready for instant generation</p>
                  <p className="text-sm text-muted-foreground">Enter your prompt and unleash the power</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}