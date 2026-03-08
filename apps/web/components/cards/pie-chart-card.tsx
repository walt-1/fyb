"use client"

import { Pie, PieChart } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@workspace/ui/components/chart"

const pieData = [
  { browser: "Chrome", visitors: 4344, fill: "var(--chart-1)" },
  { browser: "Safari", visitors: 2583, fill: "var(--chart-2)" },
  { browser: "Firefox", visitors: 1890, fill: "var(--chart-3)" },
  { browser: "Edge", visitors: 1200, fill: "var(--chart-4)" },
  { browser: "Other", visitors: 983, fill: "var(--chart-5)" },
]

const pieConfig = {
  Chrome: { label: "Chrome", color: "var(--chart-1)" },
  Safari: { label: "Safari", color: "var(--chart-2)" },
  Firefox: { label: "Firefox", color: "var(--chart-3)" },
  Edge: { label: "Edge", color: "var(--chart-4)" },
  Other: { label: "Other", color: "var(--chart-5)" },
} satisfies ChartConfig

export function PieChartCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Browser Share</CardTitle>
        <CardDescription>Last 30 days by browser</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={pieConfig}
          className="mx-auto aspect-square max-h-[200px]"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent />} />
            <Pie
              data={pieData}
              dataKey="visitors"
              nameKey="browser"
              innerRadius={50}
              strokeWidth={2}
            />
          </PieChart>
        </ChartContainer>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {pieData.map((item) => (
            <div key={item.browser} className="flex items-center gap-2 text-sm">
              <div
                className="size-2.5 rounded-full"
                style={{ backgroundColor: item.fill }}
              />
              <span className="text-muted-foreground">{item.browser}</span>
              <span className="ml-auto font-medium tabular-nums">
                {item.visitors.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
