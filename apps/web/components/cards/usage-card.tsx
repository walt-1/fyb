"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Progress } from "@workspace/ui/components/progress"

const usageItems = [
  { name: "Edge Requests", used: 842000, limit: 1000000, unit: "req" },
  { name: "Bandwidth", used: 78, limit: 100, unit: "GB" },
  { name: "Builds", used: 312, limit: 500, unit: "" },
  { name: "Serverless Exec", used: 640, limit: 1000, unit: "hrs" },
]

function formatValue(val: number, unit: string) {
  if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M ${unit}`
  if (val >= 1000) return `${(val / 1000).toFixed(0)}K ${unit}`
  return `${val}${unit ? ` ${unit}` : ""}`
}

export function UsageCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Usage</CardTitle>
        <CardDescription>Current billing period</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {usageItems.map((item) => {
          const pct = Math.round((item.used / item.limit) * 100)
          return (
            <div key={item.name} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-sm">
                <span>{item.name}</span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {formatValue(item.used, item.unit)} /{" "}
                  {formatValue(item.limit, item.unit)}
                </span>
              </div>
              <Progress value={pct} className="h-2" />
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
