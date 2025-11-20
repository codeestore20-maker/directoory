import { MagnifyingGlass } from "@phosphor-icons/react"
import { Input } from "./ui/input"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export function Hero() {
  const [searchQuery, setSearchQuery] = useState("")
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <div className="border-b-2 border-border bg-gradient-to-b from-yellow-50/50 to-background">
      <div className="container mx-auto px-4 py-10">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Discover the Best Tools for{" "}
            <span className="text-primary">
              Your Projects
            </span>
          </h1>
          <p className="text-base text-muted-foreground font-semibold max-w-2xl mx-auto">
            Explore curated collection of tools, resources, and platforms to build amazing products
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto pt-3">
            <form onSubmit={handleSearch} className="relative group">
              <MagnifyingGlass weight="bold" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none group-focus-within:text-foreground transition-colors" />
              <Input
                type="search"
                placeholder="Search tools, categories, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 h-12 text-sm font-bold border-2 focus-visible:border-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
