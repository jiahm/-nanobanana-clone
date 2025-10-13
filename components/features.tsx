import type React from "react"
import { Card } from "@/components/ui/card"
import { Sparkles, Users, ImageIcon, Zap, Layers, Globe2 } from "lucide-react"

const features = [
  {
    icon: Globe2,
    title: "Natural Language Editing",
    description:
      "Edit images using simple, conversational prompts. Nano-banana AI understands complex instructions like GPT for images.",
  },
  {
    icon: Users,
    title: "Character Consistency",
    description:
      "This model excels at preserving character details across edits. Maintain identity, clothing, and style seamlessly.",
  },
  {
    icon: ImageIcon,
    title: "Scene Preservation",
    description:
      "Keep your original backgrounds and scene elements intact. Superior scene fidelity compared to Flux Kontext.",
  },
  {
    icon: Sparkles,
    title: "One-Shot Editing",
    description:
      "Perfect results in a single attempt. Nano-banana delivers one-shot image editing challenges effortlessly.",
  },
  {
    icon: Layers,
    title: "Multi-Image Context",
    description: "Process multiple images simultaneously. Support for advanced multi-image editing workflows.",
  },
  {
    icon: Zap,
    title: "AI UGC Creation",
    description: "Create consistent AI influencers and UGC content. Perfect for social media and marketing campaigns.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 bg-banana-yellow/20 text-foreground border-banana-yellow/30">
            Core Features
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Why Choose Nano Banana?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Nano-banana is the most advanced AI image editor on LMArena. Revolutionize your photo editing with natural
            language understanding.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-2 hover:border-banana-yellow/30">
              <div className="h-12 w-12 rounded-lg bg-banana-yellow/20 flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-banana-dark" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function Badge({
  children,
  variant = "default",
  className = "",
}: { children: React.ReactNode; variant?: "default" | "secondary"; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${variant === "secondary" ? "bg-secondary" : "bg-primary"} ${className}`}
    >
      {children}
    </span>
  )
}
