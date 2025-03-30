import { useState } from "react";
import NavbarDashboard from "../../Components/Dashboards/NavbarDashboard";
import AttendeeSidebar from "../../Components/Dashboards/Attendee/AttendeeSidebar";
import AttendeeUpcomingEvent from "../../Components/Dashboards/Attendee/Events/AttendeeUpcomingEvent";
import AttendeeCompletedEvents from "../../Components/Dashboards/Attendee/Events/AttendeeCompletedEvents";
import AttendeeSuspendedEvent from "../../Components/Dashboards/Attendee/Events/AttendeeSuspendedEvent";
import AttendeeCancelledEvents from "../../Components/Dashboards/Attendee/Events/AttendeeCancelledEvents";

const AttendeeEventPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const [active, setActive] = useState(
    localStorage.getItem("activeAttendeeEventTab") || "Upcoming Events"
  );
  const tabs = [
    { id: 1, name: "Upcoming Events", active: true },
    { id: 2, name: "Completed" },
    { id: 3, name: "Suspended" },
    { id: 4, name: "Cancelled" },
  ];

  const handleTabSwitch = (item) => {
    setActive(item.name);
    localStorage.setItem("activeCreatorEventTab", item.name);
  };
  return (
    <div>
      <NavbarDashboard toggleSidebar={toggleSidebar} />

      <div className="flex">
        <AttendeeSidebar sidebarOpen={sidebarOpen} />
        <div className="mt-10 px-6 w-full">
          <div className="flex justify-between gap-16 my-6 border-b pb-6">
            <div className="text-start">
              <h1 className="text-2xl font-medium ">Events</h1>
              <p className="text-[13px">Your purchased events are contained here</p>
            </div>
          </div>

          <div className='w-full overflow-x-auto'>
            <div className='flex gap-10 bg-gray-50 border py-2 px-2 rounded-full min-w-max'>
              {
                tabs.map(tab => (
                  <div key={tab.id} className='flex-shrink-0'>
                    <button
                      className={`text-sm hover:underline cursor-pointer hover:text-primary whitespace-nowrap ${active === tab.name
                          ? 'text-primary font-medium'
                          : ''
                        }`}
                      onClick={() => handleTabSwitch(tab)}
                    >
                      {tab.name}
                    </button>
                  </div>
                ))
              }
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-6">
            {active === "Upcoming Events" && <div><AttendeeUpcomingEvent /></div>}
            {active === "Completed" && <div><AttendeeCompletedEvents /></div>}
            {active === "Suspended" && <div><AttendeeSuspendedEvent /></div>}
            {active === "Cancelled" && <div><AttendeeCancelledEvents /></div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendeeEventPage;
