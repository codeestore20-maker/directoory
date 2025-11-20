import { Link } from "react-router-dom"
import { Card } from "../components/ui/card"
import { categories } from "../data/mockData"
import { products } from "../data/mockData"
import * as Icons from "@phosphor-icons/react"

export function CategoriesPage() {
  const getCategoryCount = (category: string) => {
    return products.filter(p => p.category === category).length
  }

  const categoryIcons: Record<string, React.ReactNode> = {
    "AI & Assistants": <Icons.Robot weight="bold" className="w-10 h-10" />,
    "Productivity Tools": <Icons.Lightning weight="bold" className="w-10 h-10" />,
    "Marketing & Growth": <Icons.TrendUp weight="bold" className="w-10 h-10" />,
    "Dev Tools": <Icons.Code weight="bold" className="w-10 h-10" />,
    "Tech": <Icons.Cpu weight="bold" className="w-10 h-10" />,
    "Social Media Tools": <Icons.ShareNetwork weight="bold" className="w-10 h-10" />,
    "Analytics & Data": <Icons.ChartBar weight="bold" className="w-10 h-10" />,
    "SEO": <Icons.MagnifyingGlass weight="bold" className="w-10 h-10" />,
    "EdTech": <Icons.GraduationCap weight="bold" className="w-10 h-10" />,
    "Fintech & VC Tools": <Icons.CurrencyDollar weight="bold" className="w-10 h-10" />,
    "UI & UX Tools": <Icons.PaintBrush weight="bold" className="w-10 h-10" />,
    "No code": <Icons.Wrench weight="bold" className="w-10 h-10" />,
    "Open Source Software": <Icons.GitBranch weight="bold" className="w-10 h-10" />,
    "Community": <Icons.Users weight="bold" className="w-10 h-10" />,
    "Starter kits": <Icons.Rocket weight="bold" className="w-10 h-10" />,
  }

  return (
    <main className="container mx-auto px-4 py-8 flex-1">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-black mb-3">
            Browse by <span className="text-primary">Category</span>
          </h1>
          <p className="text-base font-semibold text-muted-foreground">
            Explore tools organized by category
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => {
            const categorySlug = category.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and')
            return (
              <Link key={category} to={`/category/${categorySlug}`}>
                <Card className="p-5 hover:border-foreground/40 transition-all cursor-pointer group bg-white">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 text-foreground group-hover:scale-110 transition-transform">
                      {categoryIcons[category] || <Icons.Package weight="bold" className="w-10 h-10" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-base mb-1 relative inline-block">
                        <span className="relative">
                          {category}
                          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                        </span>
                      </h3>
                      <p className="text-xs font-semibold text-foreground/60">
                        {getCategoryCount(category)} tools
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </main>
  )
}
