import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import React, { useMemo } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

const FeedChart = ({ label, chartData, filter, setFilter, className }) => {
  const chartConfig = useMemo(
    () => ({
      value: {
        label: label,
        color: "(var(--chart-1)hsl)",
      },
    }),
    [label]
  );
  return (
    <div className="w-full">
      <ChartContainer className="h-[370px] w-full" config={chartConfig}>
        <BarChart
          accessibilityLayer
          data={chartData}
          margin={{
            top: 0,
            right: 0,
            left: filter === "month" ? -20 : -20,
            bottom: 0,
          }}
          height={370}
        >
          <CartesianGrid
            stroke="rgba(126,128,140,0.2)"
            strokeDasharray={"4 4"}
            vertical={false}
          />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tickMargin={5}
            interval={0}
            // tickFormatter={(value) => {
            //   if (filter === "month") {
            //     return value;
            //   } else {
            //     return value.slice(0, 1);
            //   }
            // }}
            tick={{
              fill: "#ADAEB2",
              fontSize: 16,
              fontFamily: "Hellix",
            }}
          />
          <YAxis
            dataKey="value"
            tickLine={false}
            tickMargin={-10}
            axisLine={false}
            tick={{
              fill: "#ADAEB2",
              fontSize: 14,
              fontFamily: "Hellix",
            }}
            tickFormatter={(value) =>
              value > 1000 ? `₹${(value / 1000).toFixed()}k` : `₹${value}`
            }
          />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <Bar
            barSize={filter === "month" ? 20 : filter === "year" ? 30 : 40}
            dataKey="value"
            fill="#E9F0FD"
            radius={[8, 8, 0, 0]}
            activeBar={{ fill: "#3263FE" }}
          />
        </BarChart>
      </ChartContainer>
    </div>
  );
};

export default FeedChart;
