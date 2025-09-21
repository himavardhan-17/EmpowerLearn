"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

import { performanceData } from "@/lib/data"

const chartConfig = {
  "7th Grade": {
    label: "7th Grade",
    color: "hsl(var(--chart-1))",
  },
  "8th Grade": {
    label: "8th Grade",
    color: "hsl(var(--chart-2))",
  },
  "9th Grade": {
    label: "9th Grade",
    color: "hsl(var(--chart-3))",
  },
  "10th Grade": {
    label: "10th Grade",
    color: "hsl(var(--chart-4))",
  },
}

export function StudentProgressChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={performanceData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="subject"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
           <YAxis />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="7th Grade" fill="var(--color-7th Grade)" radius={4} />
          <Bar dataKey="8th Grade" fill="var(--color-8th Grade)" radius={4} />
          <Bar dataKey="9th Grade" fill="var(--color-9th Grade)" radius={4} />
          <Bar dataKey="10th Grade" fill="var(--color-10th Grade)" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
