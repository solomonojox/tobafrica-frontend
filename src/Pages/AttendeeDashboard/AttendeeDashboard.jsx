import { useContext } from "react";
import { AppContext } from "../../Context/AppContext";
import { useGetDashboardSummaryAttendeeQuery } from "../../Services/API/api";
import YearlyEventCreatedChart from "../CreatorDashboard/Dashboard/YearlyEventAttendedChart";
const AttendeeDashboard = () => {
  const { formatNumberWithCommas } = useContext(AppContext);
  const { data } = useGetDashboardSummaryAttendeeQuery();
  console.log(data);
  return (
    <div>
      <div className="flex flex-wrap gap-4 py-10">
        <div className="bg-gray-50 hover:bg-red-200 transition-colors border border-t-4 border-red-500 rounded-lg h-60 flex flex-col flex-grow-1 basis-40 items-center justify-center p-4">
          <p className="text-lg font-medium">Total Events Attended</p>
          <h1 className="text-4xl">{formatNumberWithCommas(data?.totalEventsAttended || 0)}</h1>
        </div>
        <div className="bg-gray-50 hover:bg-purple-200 transition-colors border border-t-4 border-purple-500 rounded-lg h-60 shadow flex flex-col flex-grow-1 basis-40 items-center justify-center">
          <p className="text-lg font-medium">Total Events Suspended</p>
          <h1 className="text-4xl">{formatNumberWithCommas(data?.totalEventsSuspended || 0)}</h1>
        </div>
        <div className="bg-gray-50 hover:bg-green-200 transition-colors border border-t-4 border-green-500 rounded-lg h-60 shadow flex flex-col flex-grow-1 basis-40 items-center justify-center">
          <p className="text-lg font-medium">Total Events Cancelled</p>
          <h1 className="text-4xl">{formatNumberWithCommas(data?.totalEventsCancelled || 0)}</h1>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 my-10">
        <YearlyEventCreatedChart />
      </div>
    </div>
  );
};

export default AttendeeDashboard;
