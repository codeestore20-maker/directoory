import { Link, useLocation } from "react-router-dom"
import { Button } from "./ui/button"
import { 
  Cube, 
  ListBullets, 
  PlusCircle, 
  SignIn as SignInIcon 
} from "@phosphor-icons/react"

export function Header() {
  const location = useLocation()
  
  const isActive = (path: string) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-foreground bg-background">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-foreground rounded-md flex items-center justify-center group-hover:bg-primary transition-colors">
              <Cube weight="bold" className="w-5 h-5 text-background" />
            </div>
            <div className="text-xl font-black tracking-tight">
              <span className="text-foreground">Tool</span>
              <span className="text-primary">Vault</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Link 
              to="/" 
              className={`px-4 py-2 text-sm font-bold rounded-md transition-all ${
                isActive('/') 
                  ? 'bg-foreground text-background' 
                  : 'hover:bg-foreground/5 text-foreground'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/categories" 
              className={`px-4 py-2 text-sm font-bold rounded-md transition-all flex items-center gap-2 ${
                isActive('/categories') 
                  ? 'bg-foreground text-background' 
                  : 'hover:bg-foreground/5 text-foreground'
              }`}
            >
              <ListBullets weight="bold" className="w-4 h-4" />
              Categories
            </Link>
            <Link 
              to="/submit" 
              className={`px-4 py-2 text-sm font-bold rounded-md transition-all flex items-center gap-2 ${
                isActive('/submit') 
                  ? 'bg-foreground text-background' 
                  : 'text-foreground/60 hover:bg-foreground/5 hover:text-foreground'
              }`}
            >
              <PlusCircle weight="bold" className="w-4 h-4" />
              Submit
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button variant="default" size="sm" className="hidden lg:flex font-bold h-10 gap-2 group">
              <SignInIcon weight="bold" className="w-4 h-4 group-hover:scale-110 transition-transform" />
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
