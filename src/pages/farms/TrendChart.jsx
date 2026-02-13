import React from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";

const TrendChart = ({ data, tickChar }) => {
  const chartConfig = {
    value: {
      label: "value",
    },
  };

  const renderDot = (props) => {
    const { cx, cy } = props;
    return (
      <circle
        cx={cx}
        cy={cy}
        r={4}
        fill="#fff"
        stroke="#3263FE"
        strokeWidth={2}
      />
    );
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{ backdropFilter: "blur(8px)" }}
          className="bg-primary shadow-sm py-2 px-5 rounded-[12px] border border-primary"
        >
          <p className="text-white text-sm">{payload[0].payload.label}</p>
          <p className="text-white">
            <span className="font-medium text-base">
              {payload[0].value.toLocaleString()}
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="">
      <ChartContainer className="h-[300px] w-full" config={chartConfig}>
        <AreaChart
          margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          data={data}
        >
          <CartesianGrid
            horizontal={true}
            vertical={true}
            stroke="rgba(126,128,140,0.15)"
          />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tickMargin={10}
            tick={{
              fill: "#969696",
              fontSize: 14,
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
              fontSize: 14,
              fontWeight: 400,
              fontFamily: "Hellix",
            }}
          />
          <ChartTooltip cursor={true} content={<CustomTooltip />} />
          <Area
            dataKey="value"
            strokeWidth={2.5}
            fill="url(#colorUv)"
            fillOpacity={1}
            stroke="#3263FE"
            dot={renderDot}
            activeDot={renderDot}
          />
          <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3263FE" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#3263FE" stopOpacity={0} />
            </linearGradient>
          </defs>
        </AreaChart>
      </ChartContainer>
    </div>
  );
};

export default TrendChart;
