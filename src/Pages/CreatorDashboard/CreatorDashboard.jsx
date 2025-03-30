import { useContext } from "react";
import { AppContext } from "../../Context/AppContext";
import { useGetDashboardSummaryAttendeeQuery, useGetDashboardSummaryQuery } from "../../Services/API/api";
import YearlySalesChart from "./Dashboard/YearlySalesChart";
import YearlyEventAttendedChart from "./Dashboard/YearlyEventAttendedChart";
const CreatorDashboard = () => {
  const { formatNumberWithCommas, formatCurrency } = useContext(AppContext);
  const { data } = useGetDashboardSummaryQuery();
  const { data: attendeeData } = useGetDashboardSummaryAttendeeQuery();
  // console.log(attendeeData);

  return (
    <div>
      <div className="flex flex-wrap gap-4 py-5">
        <div className="bg-gray-50 hover:bg-red-200 transition-colors border border-t-4 border-red-500 rounded-lg h-60 flex flex-col flex-grow-1 basis-40 items-center justify-center p-4">
          <p className="text-lg font-medium">Total created Events</p>
          <h1 className="text-4xl">{formatNumberWithCommas(data?.totalEventsCreated || 0)}</h1>
        </div>
        <div className="bg-gray-50 hover:bg-purple-200 transition-colors border border-t-4 border-purple-500 rounded-lg h-60 shadow flex flex-col flex-grow-1 basis-40 items-center justify-center">
          <p className="text-lg font-medium">Total Ticket sold</p>
          <h1 className="text-4xl">{formatNumberWithCommas(data?.totalTicketsSold || 0)}</h1>
        </div>
        <div className="bg-gray-50 hover:bg-green-200 transition-colors border border-t-4 border-green-500 rounded-lg h-60 shadow flex flex-col flex-grow-1 basis-40 items-center justify-center">
          <p className="text-lg font-medium">Total Sales</p>
          <h1 className="text-4xl">{formatCurrency(data?.totalRevenue || 0)}</h1>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 my-10">
        <YearlySalesChart />
        <YearlyEventAttendedChart />
      </div>

      <p className="text-xl font-medium mt-20">Summary of attended Events</p>
      <div className="flex flex-wrap gap-4 py-5">
        <div className="bg-gray-50 hover:bg-amber-100 transition-colors border border-t-4 border-amber-600 rounded-lg h-60 shadow flex flex-col flex-grow-1 basis-40 text-center items-center justify-center p-4">
          <p className="text-lg font-medium">Total Events Attended</p>
          <h1 className="text-4xl">{formatNumberWithCommas(attendeeData?.totalEventsAttended || 0)}</h1>
        </div>
        <div className="bg-gray-50 hover:bg-blue-200 transition-colors border border-t-4 border-blue-600 rounded-lg h-60 shadow flex flex-col flex-grow-1 basis-40 text-center items-center justify-center p-4">
          <p className="text-lg font-medium">Total Events Suspended</p>
          <h1 className="text-4xl">{formatNumberWithCommas(attendeeData?.totalEventsSuspended || 0)}</h1>
        </div>
        <div className="bg-gray-50 hover:bg-pink-200 transition-colors border border-t-4 border-pink-600 rounded-lg h-60 shadow flex flex-col flex-grow-1 basis-40 items-center justify-center">
          <p className="text-lg font-medium">Total Events Cancelled</p>
          <h1 className="text-4xl">{formatNumberWithCommas(attendeeData?.totalEventsCancelled || 0)}</h1>
        </div>
      </div>
    </div>
  );
};

export default CreatorDashboard;
