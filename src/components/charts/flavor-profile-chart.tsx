"use client"

import {
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  RadarChart,
} from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { FlavorProfile } from "@/lib/types"

interface FlavorProfileChartProps {
  flavorProfile: FlavorProfile
}

export function FlavorProfileChart({ flavorProfile }: FlavorProfileChartProps) {
  const chartData = [
    { attribute: "Acidity", value: flavorProfile.acidity, fullMark: 5 },
    { attribute: "Sweetness", value: flavorProfile.sweetness, fullMark: 5 },
    { attribute: "Body", value: flavorProfile.body, fullMark: 5 },
    { attribute: "Bitterness", value: flavorProfile.bitterness, fullMark: 5 },
  ]

  const chartConfig = {
    value: {
      label: "Value",
      color: "hsl(var(--chart-1))",
    },
  }

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square h-full"
    >
      <RadarChart data={chartData}>
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <PolarGrid />
        <PolarAngleAxis dataKey="attribute" />
        <PolarRadiusAxis angle={45} domain={[0, 5]} tickCount={6} />
        <Radar
          name="Flavor Profile"
          dataKey="value"
          stroke="hsl(var(--chart-1))"
          fill="hsl(var(--chart-1))"
          fillOpacity={0.6}
        />
      </RadarChart>
    </ChartContainer>
  )
}
