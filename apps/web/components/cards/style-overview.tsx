"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader } from "@workspace/ui/components/card"

const colors = [
  { label: "background", tw: "bg-background" },
  { label: "foreground", tw: "bg-foreground" },
  { label: "primary", tw: "bg-primary" },
  { label: "primary-foreground", tw: "bg-primary-foreground" },
  { label: "secondary", tw: "bg-secondary" },
  { label: "secondary-foreground", tw: "bg-secondary-foreground" },
  { label: "accent", tw: "bg-accent" },
  { label: "accent-foreground", tw: "bg-accent-foreground" },
  { label: "muted", tw: "bg-muted" },
  { label: "muted-foreground", tw: "bg-muted-foreground" },
  { label: "destructive", tw: "bg-destructive" },
  { label: "border", tw: "bg-border" },
  { label: "ring", tw: "bg-ring" },
  { label: "card", tw: "bg-card" },
  { label: "card-foreground", tw: "bg-card-foreground" },
  { label: "popover", tw: "bg-popover" },
  { label: "chart-1", tw: "bg-chart-1" },
  { label: "chart-2", tw: "bg-chart-2" },
  { label: "chart-3", tw: "bg-chart-3" },
  { label: "chart-4", tw: "bg-chart-4" },
  { label: "chart-5", tw: "bg-chart-5" },
]

function oklchToHex(oklchStr: string): string {
  try {
    const canvas = document.createElement("canvas")
    canvas.width = 1
    canvas.height = 1
    const ctx = canvas.getContext("2d")
    if (!ctx) return ""
    ctx.fillStyle = oklchStr
    ctx.fillRect(0, 0, 1, 1)
    const d = Array.from(ctx.getImageData(0, 0, 1, 1).data)
    return `#${d[0]!.toString(16).padStart(2, "0")}${d[1]!.toString(16).padStart(2, "0")}${d[2]!.toString(16).padStart(2, "0")}`
  } catch {
    return ""
  }
}

function ColorSwatch({ label, tw }: { label: string; tw: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [hex, setHex] = useState("")

  useEffect(() => {
    if (!ref.current) return
    const raw = getComputedStyle(ref.current).backgroundColor
    // raw is typically rgb(r, g, b) or oklch(...)
    if (raw.startsWith("oklch")) {
      setHex(oklchToHex(raw))
    } else {
      const match = raw.match(/(\d+)/g)
      if (match && match.length >= 3) {
        const nums = Array.from(match.map(Number))
        setHex(
          `#${nums[0]!.toString(16).padStart(2, "0")}${nums[1]!.toString(16).padStart(2, "0")}${nums[2]!.toString(16).padStart(2, "0")}`
        )
      }
    }
  }, [])

  return (
    <div className="flex flex-col gap-1.5">
      <div
        ref={ref}
        className={`aspect-square w-full rounded-md ring ring-border/50 ${tw}`}
      />
      <div className="min-w-0">
        <p className="truncate text-[10px] leading-tight font-medium">
          {label}
        </p>
        <p className="font-mono text-[10px] leading-tight text-muted-foreground">
          {hex || "..."}
        </p>
      </div>
    </div>
  )
}

export function StyleOverview() {
  return (
    <Card>
      <CardHeader>
        <h1 className="text-4xl font-bold tracking-tight">Fyb</h1>
        <p className="text-sm text-muted-foreground">Design System</p>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-3">
          {colors.map((color) => (
            <ColorSwatch key={color.label} label={color.label} tw={color.tw} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
