import { useParams, Link } from "react-router-dom"
import { ArrowLeft, SortAscending } from "@phosphor-icons/react"
import { useState } from "react"
import { Sidebar } from "../components/Sidebar"
import { RightSidebar } from "../components/RightSidebar"
import { ProductCard } from "../components/ProductCard"
import { products, categories } from "../data/mockData"

export function CategoryPage() {
  const { slug } = useParams()
  const [sortParam, setSortParam] = useState("newest")
  
  // Convert slug back to category name
  const categoryName = categories.find(cat => 
    cat.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and') === slug
  ) || ""

  const handleCategoryChange = (category: string) => {
    const categorySlug = category.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and')
    window.location.href = `/category/${categorySlug}`
  }

  let filteredProducts = products.filter(p => p.category === categoryName)

  // Apply sorting
  filteredProducts = [...filteredProducts].sort((a, b) => {
    switch (sortParam) {
      case "oldest":
        return parseInt(a.id) - parseInt(b.id)
      case "name":
        return a.name.localeCompare(b.name)
      case "newest":
      default:
        return parseInt(b.id) - parseInt(a.id)
    }
  })

  if (!categoryName) {
    return (
      <main className="container mx-auto px-4 py-12 flex-1">
        <div className="text-center">
          <h1 className="text-2xl font-black mb-4">Category Not Found</h1>
          <Link to="/categories" className="text-primary font-bold hover:underline">
            Browse all categories
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="container mx-auto px-4 py-5 flex-1">
      <div className="flex gap-5">
        {/* Left Sidebar */}
        <div className="hidden lg:block">
          <Sidebar 
            selectedCategory={categoryName}
            onSelectCategory={handleCategoryChange}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Back Button */}
          <Link 
            to="/categories" 
            className="inline-flex items-center gap-2 text-sm font-bold text-foreground/60 hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft weight="bold" className="w-4 h-4" />
            All Categories
          </Link>

          {/* Category Header */}
          <div className="mb-4">
            <h1 className="text-3xl font-black mb-2">{categoryName}</h1>
            <p className="text-sm font-semibold text-foreground/60">
              Discover the best tools in {categoryName}
            </p>
          </div>

          {/* Toolbar */}
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-foreground/70">
              {filteredProducts.length} tools
            </p>
            
            <div className="flex items-center gap-2">
              <SortAscending weight="bold" className="w-4 h-4 text-foreground/60" />
              <select
                value={sortParam}
                onChange={(e) => setSortParam(e.target.value)}
                className="h-8 px-2 text-xs font-bold border-2 border-border rounded-md focus:outline-none focus:border-foreground bg-background"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Name (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Products */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-base font-bold text-foreground/60">
                No tools found in this category yet.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="hidden xl:block">
          <RightSidebar />
        </div>
      </div>
    </main>
  )
}
