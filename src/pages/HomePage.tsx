import { useSearchParams } from "react-router-dom"
import { SortAscending } from "@phosphor-icons/react"
import { Sidebar } from "../components/Sidebar"
import { RightSidebar } from "../components/RightSidebar"
import { ProductCard } from "../components/ProductCard"
import { products } from "../data/mockData"

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get("search") || ""
  const categoryParam = searchParams.get("category") || ""
  const sortParam = searchParams.get("sort") || "newest"
  
  const selectedCategory = searchQuery ? "All" : (categoryParam || "All")

  const handleCategoryChange = (category: string) => {
    if (category === "All") {
      window.location.href = "/"
    } else {
      const categorySlug = category.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and')
      window.location.href = `/category/${categorySlug}`
    }
  }

  const handleSortChange = (sort: string) => {
    const params = new URLSearchParams(searchParams)
    params.set("sort", sort)
    setSearchParams(params)
  }

  let filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  // Apply search filter
  if (searchQuery) {
    const query = searchQuery.toLowerCase()
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.tags.some(tag => tag.toLowerCase().includes(query)) ||
      p.category.toLowerCase().includes(query)
    )
  }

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

  return (
    <main className="container mx-auto px-4 py-5 flex-1">
      <div className="flex gap-5">
        {/* Left Sidebar */}
        <div className="hidden lg:block">
          <Sidebar 
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategoryChange}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-foreground/70">
              {filteredProducts.length} tools found
              {searchQuery && ` for "${searchQuery}"`}
              {selectedCategory !== "All" && !searchQuery && ` in ${selectedCategory}`}
            </p>
            
            <div className="flex items-center gap-2">
              <SortAscending weight="bold" className="w-4 h-4 text-foreground/60" />
              <select
                value={sortParam}
                onChange={(e) => handleSortChange(e.target.value)}
                className="h-8 px-2 text-xs font-bold border-2 border-border rounded-md focus:outline-none focus:border-foreground bg-background"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Name (A-Z)</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-base font-bold text-foreground/60">
                No tools found. Try a different search or category.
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
