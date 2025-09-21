"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartConfig = {
  score: {
    label: "Your Score",
    color: "hsl(var(--primary))",
  },
}

interface StudentProgressChartProps {
    data: {
        lessonTitle: string;
        score: number;
        totalQuestions: number;
    }[];
}

export function StudentProgressChart({ data }: StudentProgressChartProps) {

  const chartData = data.map(item => ({
      name: item.lessonTitle.split(" ").slice(0, 2).join(" "), // Keep title short
      score: item.score,
      total: item.totalQuestions
  }));

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer width="100%" height={250}>
        <LineChart
            data={chartData} 
            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
        >
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value}
          />
          <YAxis
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent
              labelFormatter={(label, payload) => {
                return payload[0]?.payload?.name || label;
              }}
              formatter={(value, name, props) => (
                <div className="flex flex-col">
                  <span>Your Score: {props.payload.score} / {props.payload.total}</span>
                </div>
              )}
             />}
          />
          <Line
            dataKey="score"
            type="monotone"
            stroke="var(--color-score)"
            strokeWidth={2}
            dot={{
              fill: "var(--color-score)",
              r: 4,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
