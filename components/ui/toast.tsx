import * as React from "react"
import { cn } from "@/lib/utils"

interface ToastProps {
  message: string
  type?: "success" | "error" | "info"
  onClose?: () => void
}

export function Toast({ message, type = "info", onClose }: ToastProps) {
  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 z-50 rounded-lg border p-4 shadow-lg",
        type === "success" && "bg-green-50 border-green-200 text-green-800",
        type === "error" && "bg-red-50 border-red-200 text-red-800",
        type === "info" && "bg-blue-50 border-blue-200 text-blue-800"
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <p>{message}</p>
        {onClose && (
          <button
            onClick={onClose}
            className="text-current hover:opacity-70"
          >
            ×
          </button>
        )}
      </div>
    </div>
  )
}

