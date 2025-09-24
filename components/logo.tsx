"use client"

export function Logo({ className = "h-8 w-auto", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <div
      className={`flex items-center ${className} ${onClick ? "cursor-pointer hover:opacity-80 transition-opacity" : ""}`}
      onClick={onClick}
    >
      <img src="/images/bridge-ai-logo.png" alt="Bridge AI" className="h-8 w-auto object-contain" />
    </div>
  )
}
