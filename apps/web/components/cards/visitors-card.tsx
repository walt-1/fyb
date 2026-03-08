"use client"

import { Area, AreaChart, XAxis } from "recharts"
import { Badge } from "@workspace/ui/components/badge"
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

const data = [
  { date: "Jan", visitors: 2100 },
  { date: "Feb", visitors: 2400 },
  { date: "Mar", visitors: 1800 },
  { date: "Apr", visitors: 3200 },
  { date: "May", visitors: 2900 },
  { date: "Jun", visitors: 3500 },
]

const config = {
  visitors: { label: "Visitors", color: "var(--chart-2)" },
} satisfies ChartConfig

export function VisitorsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Visitors <Badge variant="secondary">+12.5%</Badge>
        </CardTitle>
        <CardDescription>Total visitors over the last 6 months</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="max-h-[120px] w-full">
          <AreaChart
            data={data}
            margin={{ left: 0, right: 0, top: 4, bottom: 0 }}
          >
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              dataKey="visitors"
              type="monotone"
              fill="var(--color-visitors)"
              fillOpacity={0.3}
              stroke="var(--color-visitors)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
