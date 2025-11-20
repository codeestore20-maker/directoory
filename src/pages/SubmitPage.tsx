import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { PaperPlaneTilt, Link as LinkIcon, Tag } from "@phosphor-icons/react"
import { Card } from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { categories } from "../data/mockData"

export function SubmitPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    website: "",
    category: "",
    tags: [] as string[],
  })
  const [currentTag, setCurrentTag] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would send to backend
    console.log("Submitting:", formData)
    alert("Thank you! Your tool has been submitted for review.")
    navigate("/")
  }

  const addTag = () => {
    if (currentTag && !formData.tags.includes(currentTag)) {
      setFormData({ ...formData, tags: [...formData.tags, currentTag] })
      setCurrentTag("")
    }
  }

  const removeTag = (tag: string) => {
    setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) })
  }

  return (
    <main className="container mx-auto px-4 py-8 flex-1">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-xl mb-4">
            <PaperPlaneTilt weight="bold" className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-black mb-3">
            Submit Your <span className="text-primary">Tool</span>
          </h1>
          <p className="text-base font-semibold text-foreground/70">
            Share your product with thousands of developers and makers
          </p>
        </div>

        {/* Form */}
        <Card className="p-6 border-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Tool Name */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">
                Tool Name *
              </label>
              <Input
                required
                placeholder="e.g., ToolVault"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="font-medium"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">
                Description *
              </label>
              <textarea
                required
                placeholder="Brief description of your tool..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full min-h-[100px] px-3 py-2 text-sm font-medium border-2 border-border rounded-md focus:outline-none focus:border-foreground resize-none"
              />
            </div>

            {/* Website */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground flex items-center gap-2">
                <LinkIcon weight="bold" className="w-4 h-4" />
                Website URL *
              </label>
              <Input
                required
                type="url"
                placeholder="https://yourtool.com"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="font-medium"
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">
                Category *
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full h-10 px-3 text-sm font-medium border-2 border-border rounded-md focus:outline-none focus:border-foreground bg-background"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Tags */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground flex items-center gap-2">
                <Tag weight="bold" className="w-4 h-4" />
                Tags
              </label>
              <div className="flex gap-2">
                <Input
                  placeholder="Add a tag..."
                  value={currentTag}
                  onChange={(e) => setCurrentTag(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                  className="font-medium"
                />
                <Button type="button" onClick={addTag} variant="outline">
                  Add
                </Button>
              </div>
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="font-semibold cursor-pointer hover:bg-foreground hover:text-background"
                      onClick={() => removeTag(tag)}
                    >
                      {tag} ×
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button type="submit" className="w-full h-12 text-base gap-2">
                <PaperPlaneTilt weight="bold" className="w-5 h-5" />
                Submit Tool
              </Button>
            </div>
          </form>
        </Card>

        {/* Info */}
        <div className="mt-6 text-center">
          <p className="text-xs font-semibold text-foreground/60">
            Your submission will be reviewed within 24-48 hours
          </p>
        </div>
      </div>
    </main>
  )
}
