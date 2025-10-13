import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"

const faqs = [
  {
    question: "What makes Nano Banana different from other AI image editors?",
    answer:
      "Nano Banana uses advanced natural language processing to understand complex editing instructions. Unlike traditional tools, it excels at character consistency and scene preservation, making it perfect for creating cohesive image series and maintaining original composition integrity.",
  },
  {
    question: "How fast is the image generation process?",
    answer:
      "Nano Banana is optimized for speed. Most edits complete in under 2 seconds, with simple transformations happening in milliseconds. Our lightning-fast neural engine ensures you spend more time creating and less time waiting.",
  },
  {
    question: "Can I use Nano Banana for commercial projects?",
    answer:
      "Yes! All images generated with Nano Banana can be used for commercial purposes. Our Pro and Enterprise plans include full commercial licensing, making it perfect for marketing campaigns, social media content, and client work.",
  },
  {
    question: "What file formats are supported?",
    answer:
      "Nano Banana supports all major image formats including JPG, PNG, WebP, and HEIC. You can upload images up to 10MB in size, and we automatically optimize output for web and print use.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "We offer a generous free tier that includes 50 generations per month. No credit card required to start. Upgrade anytime to unlock unlimited generations and advanced features.",
  },
  {
    question: "How does the multi-image context feature work?",
    answer:
      "Our multi-image context allows you to upload multiple reference images and apply consistent edits across all of them. This is perfect for creating character series, product variations, or maintaining brand consistency across multiple assets.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 bg-banana-yellow/20 text-foreground border-banana-yellow/30">
            FAQ
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Everything you need to know about Nano Banana
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border-2 border-border rounded-lg px-6 hover:border-banana-yellow/30 transition-colors"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
