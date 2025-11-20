import { CircleNotch } from "@phosphor-icons/react"

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <CircleNotch weight="bold" className="w-8 h-8 text-primary animate-spin" />
    </div>
  )
}
