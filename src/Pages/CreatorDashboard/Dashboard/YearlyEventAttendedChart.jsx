/* eslint-disable react/prop-types */
import {
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts";
import { useGetDashboardEventAttendedStatQuery } from "../../../Services/API/api";

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const YearlyEventAttendedChart = () => {
    const { data } = useGetDashboardEventAttendedStatQuery();
    const displayedData = data?.data;

    const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
        const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
        const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

        return (
            <text
                x={x}
                y={y}
                fill="white"
                textAnchor={x > cx ? 'start' : 'end'}
                dominantBaseline="central"
            >
                {`${displayedData[index]?.year}: ${(percent * 100).toFixed(0)}%`}
            </text>
        );
    };

    return (
        <div className="w-full h-[350px]">
            <h2 className="text-xl font-bold text-center">Total Events Attended by Year</h2>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={displayedData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={renderCustomizedLabel}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="totalCreated"
                    >
                        {displayedData?.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                            />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value, name, props) => [
                            `${value} events`,
                            `Year: ${props.payload.year}`
                        ]}
                    />
                    <Legend 
                        formatter={(value, entry, index) => {
                            const year = displayedData[index]?.year;
                            const count = displayedData[index]?.totalCreated;
                            return `${year}: ${count} events`;
                        }}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default YearlyEventAttendedChart;