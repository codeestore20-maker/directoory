import { categories } from "@/data/mockData"
import { cn } from "@/lib/utils"

interface SidebarProps {
  selectedCategory: string
  onSelectCategory: (category: string) => void
}

export function Sidebar({ selectedCategory, onSelectCategory }: SidebarProps) {
  return (
    <aside className="w-[240px] flex-shrink-0 sticky top-[72px] h-fit">
      <div className="space-y-3">
        {/* Categories */}
        <div>
          <h3 className="text-[11px] font-black text-foreground uppercase tracking-wider mb-2 px-1">
            Categories
          </h3>
          <div className="space-y-0.5">
            <button
              onClick={() => onSelectCategory("All")}
              className={cn(
                "w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-bold transition-all",
                selectedCategory === "All"
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-foreground/5 text-foreground"
              )}
            >
              <span>All Categories</span>
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => onSelectCategory(category)}
                className={cn(
                  "w-full text-left px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all",
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-foreground/5 text-foreground/80 hover:text-foreground"
                )}
              >
                <span className="truncate">{category}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
