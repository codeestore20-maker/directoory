import { ArrowSquareOut } from "@phosphor-icons/react"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import { Card } from "./ui/card"
import type { Product } from "@/data/mockData"
import { Link } from "react-router-dom"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.id}`}>
      <Card className="p-3 hover:border-foreground/40 transition-all cursor-pointer group bg-white">
        <div className="flex gap-3">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-yellow-100 to-yellow-200 flex items-center justify-center text-2xl border border-yellow-300">
              {product.logo}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0 space-y-2">
            {/* Title & Button */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base leading-tight relative inline-block">
                  <span className="relative">
                    {product.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                  </span>
                </h3>
                {/* Status Badges */}
                <div className="flex items-center gap-1.5 mt-1.5">
                  {product.featured && (
                    <Badge variant="featured" size="sm" className="font-bold">
                      Featured
                    </Badge>
                  )}
                  {product.new && (
                    <Badge variant="secondary" size="sm" className="font-bold">
                      New
                    </Badge>
                  )}
                </div>
              </div>
              <Button
                variant="outline"
                size="icon"
                className="flex-shrink-0 h-8 w-8 hover:bg-foreground hover:text-background hover:border-foreground transition-all"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  window.open(product.website, "_blank")
                }}
              >
                <ArrowSquareOut weight="bold" className="w-4 h-4" />
              </Button>
            </div>

            {/* Description */}
            <p className="text-xs text-foreground/70 line-clamp-2 font-medium leading-relaxed">
              {product.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {product.tags.map((tag) => (
                <Badge key={tag} variant="outline" size="sm" className="font-semibold text-foreground/80">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
