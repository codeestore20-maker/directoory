import { useParams, Link } from "react-router-dom"
import { ArrowSquareOut } from "@phosphor-icons/react"
import { products } from "../data/mockData"
import { Card } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Button } from "../components/ui/button"
import { ProductCard } from "../components/ProductCard"

export function ProductDetailPage() {
  const { id } = useParams()
  const product = products.find(p => p.id === id)

  if (!product) {
    return (
      <main className="container mx-auto px-4 py-12 flex-1">
        <div className="text-center">
          <h1 className="text-2xl font-black mb-4">Product Not Found</h1>
          <Link to="/" className="text-primary font-bold hover:underline">
            Go back home
          </Link>
        </div>
      </main>
    )
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 6)

  const categorySlug = product.category.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and')

  return (
    <main className="container mx-auto px-4 py-5 flex-1">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground/60 mb-5">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <Link to={`/category/${categorySlug}`} className="hover:text-foreground transition-colors">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        {/* Product Header */}
        <div className="mb-5">
          {/* Top Section */}
          <div className="flex gap-4 items-start mb-4">
            <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-yellow-100 to-yellow-200 flex items-center justify-center text-4xl flex-shrink-0 border-2 border-yellow-300">
              {product.logo}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex-1">
                  <h1 className="text-2xl font-black mb-1 leading-tight">{product.name}</h1>
                  <div className="flex items-center gap-2">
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
                    <Link to={`/category/${categorySlug}`}>
                      <Badge variant="outline" size="sm" className="font-semibold hover:bg-foreground hover:text-background transition-all cursor-pointer">
                        {product.category}
                      </Badge>
                    </Link>
                  </div>
                </div>
                
                <Button
                  size="sm"
                  className="font-bold gap-2 flex-shrink-0"
                  onClick={() => window.open(product.website, "_blank")}
                >
                  <ArrowSquareOut weight="bold" className="w-4 h-4" />
                  Visit
                </Button>
              </div>
              
              <p className="text-sm font-medium text-foreground/70 leading-relaxed">
                {product.description}
              </p>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t-2 border-border">
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <Badge key={tag} variant="outline" size="sm" className="font-semibold">
                  {tag}
                </Badge>
              ))}
            </div>
            
            <div className="flex items-center gap-4 text-xs font-bold flex-shrink-0">
              {product.pricing && (
                <div className="text-foreground/60">{product.pricing}</div>
              )}
              {product.users && (
                <div className="text-primary">{product.users} users</div>
              )}
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-5">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4">
            {/* About */}
            <Card className="p-4 border-2">
              <h2 className="text-base font-black mb-3">About</h2>
              <div className="space-y-3 text-sm font-medium text-foreground/70 leading-relaxed">
                <p>
                  {product.name} is a powerful solution designed for teams and individuals who need reliable {product.tags[0].toLowerCase()} capabilities. Built with modern workflows in mind, it streamlines your processes and helps you achieve more in less time.
                </p>
                <p>
                  Whether you're just starting out or you're an experienced professional, {product.name} adapts to your needs. Thousands of users rely on it daily to power their {product.category.toLowerCase()} workflows.
                </p>
              </div>
            </Card>

            {/* Features */}
            <Card className="p-4 border-2">
              <h2 className="text-base font-black mb-3">Key Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.tags.map((tag, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary-foreground text-xs font-black">✓</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">{tag}</p>
                      <p className="text-xs font-medium text-foreground/60">
                        Professional tools
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Quick Info */}
            <Card className="p-4 border-2 bg-muted/30">
              <h3 className="text-sm font-black mb-3">Details</h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground/60">Category</span>
                  <Link to={`/category/${categorySlug}`}>
                    <span className="font-bold hover:text-primary transition-colors">
                      {product.category}
                    </span>
                  </Link>
                </div>
                {product.pricing && (
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground/60">Pricing</span>
                    <span className="font-bold">{product.pricing}</span>
                  </div>
                )}
                {product.users && (
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground/60">Users</span>
                    <span className="font-bold text-primary">{product.users}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground/60">Status</span>
                  <span className="font-bold text-green-600">Active</span>
                </div>
              </div>
            </Card>

            {/* CTA */}
            <Card className="p-4 border-2 bg-foreground text-background">
              <h3 className="text-sm font-black mb-2">Get Started</h3>
              <p className="text-xs font-medium mb-3 opacity-90">
                Try {product.name} today
              </p>
              <Button
                className="w-full"
                onClick={() => window.open(product.website, "_blank")}
              >
                <ArrowSquareOut weight="bold" className="w-4 h-4 mr-2" />
                Visit Website
              </Button>
            </Card>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-black">More in {product.category}</h2>
              <Link 
                to={`/category/${categorySlug}`}
                className="text-xs font-bold text-foreground/60 hover:text-primary transition-colors"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
