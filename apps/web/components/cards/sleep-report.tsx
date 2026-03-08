"use client"

import { Bar, BarChart, XAxis, YAxis } from "recharts"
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

const sleepData = [
  { day: "Mon", deep: 2.1, light: 3.5, rem: 1.8 },
  { day: "Tue", deep: 1.8, light: 4.0, rem: 1.5 },
  { day: "Wed", deep: 2.5, light: 3.2, rem: 2.0 },
  { day: "Thu", deep: 1.6, light: 3.8, rem: 1.9 },
  { day: "Fri", deep: 2.2, light: 3.6, rem: 1.7 },
  { day: "Sat", deep: 2.8, light: 4.2, rem: 2.1 },
  { day: "Sun", deep: 2.4, light: 3.9, rem: 2.3 },
]

const sleepConfig = {
  deep: { label: "Deep", color: "var(--chart-1)" },
  light: { label: "Light", color: "var(--chart-3)" },
  rem: { label: "REM", color: "var(--chart-4)" },
} satisfies ChartConfig

export function SleepReport() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sleep Report</CardTitle>
        <CardDescription>Sleep stages this week</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={sleepConfig} className="max-h-[180px] w-full">
          <BarChart data={sleepData} margin={{ left: 0, right: 0 }}>
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={6}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v}h`}
              width={30}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar
              dataKey="deep"
              stackId="a"
              fill="var(--color-deep)"
              radius={[0, 0, 4, 4]}
            />
            <Bar dataKey="light" stackId="a" fill="var(--color-light)" />
            <Bar
              dataKey="rem"
              stackId="a"
              fill="var(--color-rem)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
          <div>
            <div className="text-xs text-muted-foreground">Avg Deep</div>
            <div className="font-medium">2.2h</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Avg Light</div>
            <div className="font-medium">3.7h</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Avg REM</div>
            <div className="font-medium">1.9h</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
