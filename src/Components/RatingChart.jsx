import React from "react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const RatingChart = ({ detailsAppData }) => {
  if (!detailsAppData) return null;

  const ratingChartData = [...detailsAppData.ratings].reverse().map((r) => ({
    name: r.name,
    count: r.count,
  }));

  const reversRatingData = [...ratingChartData];

  console.log(reversRatingData);
  return (
    <div className="w-full px-2 sm:px-6 lg:px-8 py-4 lg:max-w-[1440px] mx-auto border-y-2">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={reversRatingData}
          layout="vertical"
          margin={{ top: 20, right: 30, bottom: 5 }}
        >
          <XAxis type="number"></XAxis>
          <YAxis type="category" dataKey="name"></YAxis>
          <Tooltip />
          <Bar dataKey="count" fill="#FFA500"></Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RatingChart;
