import { Link } from "react-router-dom"
import { MagnifyingGlass, House } from "@phosphor-icons/react"
import { Button } from "../components/ui/button"

export function NotFoundPage() {
  return (
    <main className="container mx-auto px-4 py-20 flex-1">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <div className="text-9xl font-black text-primary">404</div>
        <h1 className="text-4xl font-black">Page Not Found</h1>
        <p className="text-base font-semibold text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <div className="flex items-center justify-center gap-3 pt-6">
          <Link to="/">
            <Button className="gap-2">
              <House weight="bold" className="w-5 h-5" />
              Go Home
            </Button>
          </Link>
          <Link to="/categories">
            <Button variant="outline" className="gap-2">
              <MagnifyingGlass weight="bold" className="w-5 h-5" />
              Browse Categories
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
