import React from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";

const GrowthChart = ({
  data,
  tickFormatter = (value) => (value >= 1000 ? `₹${value / 1000}k` : value),
  tickChar,
}) => {
  const chartConfig = {
    value: {
      label: "value",
    },
  };
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{ backdropFilter: "blur(8px)" }}
          className="bg-primary shadow-sm py-2 px-5 rounded-[12px] border border-primary"
        >
          <p className="text-white text-sm">
            {}
            {payload[0].payload.label}
          </p>
          <p className="text-white">
            <span className="font-medium text-base">
              ₹{payload[0].value.toLocaleString()}
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full">
      <ChartContainer
        className="h-[370px] w-full overflow-y-auto"
        config={chartConfig}
      >
        <AreaChart
          // margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
          data={data}
        >
          <CartesianGrid
            horizontal={true}
            vertical={false}
            stroke="rgba(126,128,140,0.2)"
            strokeDasharray="4 4"
          />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tickMargin={10}
            tick={{
              fill: "#969696",
              fontSize: 16,
              fontWeight: 400,
              fontFamily: "Hellix",
            }}
            tickFormatter={(value) =>
              tickChar ? value.slice(0, tickChar) : value
            }
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tickMargin={15}
            tick={{
              fill: "#969696",
              fontSize: 16,
              fontWeight: 400,
              fontFamily: "Hellix",
            }}
            tickFormatter={tickFormatter}
          />
          <ChartTooltip cursor={true} content={<CustomTooltip />} />
          <Area
            dataKey="value"
            type="natural"
            strokeWidth={2.5}
            fill="url(#colorUv)"
            fillOpacity={0.4}
            stroke="#3263FE"
          />
          <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3263FE" />
              <stop offset="100%" stopColor="rgba(50, 99, 254, 0)" />
            </linearGradient>
          </defs>
        </AreaChart>
      </ChartContainer>
    </div>
  );
};

export default GrowthChart;
