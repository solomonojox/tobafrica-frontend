// import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useGetDashboardSalesQuery } from "../../../Services/API/api";

const YearlySalesChart = () => {
    const { data } = useGetDashboardSalesQuery();
    const displayData = data?.data
    return (
        <div className="p-4 bg-white shadow-md rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Yearly Sales Insights</h2>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={displayData}>
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip formatter={(value) => new Intl.NumberFormat().format(value)} />
                    <Legend />
                    {/* <Bar dataKey="totalSold" fill="#82ca9d" name="Tickets Sold" /> */}
                    <Bar dataKey="totalRevenue" fill="#8884d8" name="Total Revenue" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default YearlySalesChart;
