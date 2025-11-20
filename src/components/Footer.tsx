import { useState } from "react"
import { Cube, PaperPlaneTilt } from "@phosphor-icons/react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"

export function Footer() {
  const [email, setEmail] = useState("")

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Thanks for subscribing with ${email}!`)
    setEmail("")
  }

  return (
    <footer className="border-t-2 border-foreground bg-muted/30 mt-12">
      <div className="container mx-auto px-4 py-8">
        {/* Newsletter */}
        <div className="mb-8 max-w-2xl mx-auto text-center">
          <h3 className="text-lg font-black mb-2">Stay Updated</h3>
          <p className="text-xs font-semibold text-foreground/60 mb-4">
            Get the latest tools and resources delivered to your inbox weekly
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex gap-2 max-w-md mx-auto">
            <Input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="font-medium"
            />
            <Button type="submit" className="gap-2 flex-shrink-0">
              <PaperPlaneTilt weight="bold" className="w-4 h-4" />
              Subscribe
            </Button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-foreground rounded-md flex items-center justify-center">
                <Cube weight="bold" className="w-4 h-4 text-background" />
              </div>
              <div className="text-lg font-black tracking-tight">
                <span className="text-foreground">Tool</span>
                <span className="text-primary">Vault</span>
              </div>
            </div>
            <p className="text-xs font-semibold text-muted-foreground">
              Discover the best tools and resources for your projects
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider mb-3">Product</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors">Browse Tools</a></li>
              <li><a href="#" className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors">Categories</a></li>
              <li><a href="#" className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors">Submit Tool</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider mb-3">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors">About</a></li>
              <li><a href="#" className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider mb-3">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 text-center">
          <p className="text-xs font-semibold text-muted-foreground">
            © 2025 ToolVault. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
