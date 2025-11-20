import { Badge } from "./ui/badge"
import { Card } from "./ui/card"
import { Hash, PaperPlaneTilt, Star } from "@phosphor-icons/react"
import { products } from "../data/mockData"
import { Link } from "react-router-dom"

export function RightSidebar() {
  const popularTags = [
    "AI", "SaaS", "Productivity", "Design", "Marketing",
    "Analytics", "Developer Tools", "No-code", "API",
    "Automation", "SEO", "Content", "Team Collaboration"
  ]

  // Get a featured product
  const featuredProduct = products.find(p => p.featured) || products[0]

  return (
    <aside className="w-[280px] flex-shrink-0 sticky top-[72px] h-fit space-y-4">
      {/* Featured Product */}
      <Card className="p-4 bg-gradient-to-br from-yellow-50 to-background border-2">
        <div className="flex items-center gap-2 mb-3">
          <Star weight="fill" className="w-4 h-4 text-primary" />
          <h3 className="text-xs font-black uppercase tracking-wider">
            Featured Tool
          </h3>
        </div>
        <Link to={`/product/${featuredProduct.id}`}>
          <div className="space-y-3 group cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-yellow-100 to-yellow-200 flex items-center justify-center text-2xl flex-shrink-0 border border-yellow-300">
                {featuredProduct.logo}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold group-hover:text-primary transition-colors line-clamp-1">
                  {featuredProduct.name}
                </h4>
                <p className="text-xs font-medium text-foreground/60 line-clamp-1">
                  {featuredProduct.category}
                </p>
              </div>
            </div>
            <p className="text-xs font-medium text-foreground/70 line-clamp-2 leading-relaxed">
              {featuredProduct.description}
            </p>
            <div className="flex flex-wrap gap-1">
              {featuredProduct.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" size="sm" className="font-semibold text-[10px]">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </Link>
      </Card>

      {/* Popular Tags */}
      <Card className="p-4 border-2">
        <div className="flex items-center gap-2 mb-3">
          <Hash weight="bold" className="w-4 h-4" />
          <h3 className="text-xs font-black uppercase tracking-wider">
            Popular Tags
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {popularTags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              size="sm"
              className="font-semibold hover:bg-foreground hover:text-background hover:border-foreground cursor-pointer transition-all"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </Card>

      {/* Submit CTA */}
      <Card className="p-4 bg-foreground text-background border-2 border-foreground relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <PaperPlaneTilt weight="bold" className="w-5 h-5" />
            <h3 className="text-sm font-black">
              Submit Your Tool
            </h3>
          </div>
          <p className="text-xs font-medium mb-3 opacity-90">
            Share your product with thousands of developers and makers
          </p>
          <a href="/submit">
            <button className="w-full bg-primary text-primary-foreground font-bold text-sm py-2.5 rounded-md hover:bg-primary/90 hover:scale-[1.02] active:scale-95 transition-all">
              Submit Now
            </button>
          </a>
        </div>
      </Card>
    </aside>
  )
}
