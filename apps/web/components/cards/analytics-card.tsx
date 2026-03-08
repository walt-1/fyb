"use client"

import { Area, AreaChart } from "recharts"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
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

const chartData = [
  { month: "January", visitors: 186 },
  { month: "February", visitors: 305 },
  { month: "March", visitors: 237 },
  { month: "April", visitors: 73 },
  { month: "May", visitors: 209 },
  { month: "June", visitors: 214 },
]

const chartConfig = {
  visitors: {
    label: "Visitors",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export function AnalyticsCard() {
  return (
    <Card className="overflow-hidden pb-0">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Analytics</CardTitle>
            <CardDescription className="mt-1 flex items-center gap-2">
              418.2K Visitors <Badge>+10%</Badge>
            </CardDescription>
          </div>
          <Button variant="outline" size="sm">
            View Analytics
          </Button>
        </div>
      </CardHeader>
      <ChartContainer config={chartConfig} className="aspect-[1/0.35] w-full">
        <AreaChart
          accessibilityLayer
          data={chartData}
          margin={{ left: 0, right: 0, top: 0, bottom: 0 }}
        >
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="line" hideLabel />}
          />
          <Area
            dataKey="visitors"
            type="linear"
            fill="var(--color-visitors)"
            fillOpacity={0.4}
            stroke="var(--color-visitors)"
          />
        </AreaChart>
      </ChartContainer>
    </Card>
  )
}
