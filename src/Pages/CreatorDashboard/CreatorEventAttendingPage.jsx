import { useState } from "react";
import NavbarDashboard from "../../Components/Dashboards/NavbarDashboard";
import CreatorSidebar from "../../Components/Dashboards/Creator/CreatorSidebar";
import CreatorEventsToAttend from "../../Components/Dashboards/Creator/Events/CreatorEventsToAttend";
import CreatorPastAttendedEvents from "../../Components/Dashboards/Creator/Events/CreatorPastAttendedEvents";

const CreatorEventAttendingPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const [active, setActive] = useState(
    localStorage.getItem("activeCreatorEventAttendingTab") || "Upcoming Events"
  );
  const tabs = [
    { id: 1, name: "Upcoming Events", active: true },
    { id: 2, name: "Past Events" },
  ];

  const handleTabSwitch = (item) => {
    setActive(item.name);
    localStorage.setItem("activeCreatorEventTab", item.name);
  };
  return (
    <div>
      <NavbarDashboard toggleSidebar={toggleSidebar} />

      <div className="flex">
        <CreatorSidebar sidebarOpen={sidebarOpen} />
        <div className="mt-10 px-6 w-full">
          <div className="flex justify-between gap-16 my-6 border-b pb-6">
            <div className="text-start">
              <h1 className="text-2xl font-medium ">Events</h1>
              <p className="text-[13px">Your purchased events are contained here</p>
            </div>
          </div>

          <div className="flex justify-center gap-10 bg-gray-50 border py-2 px-2 rounded-full w-80 ">
            {tabs.map((tab) => (
              <div key={tab.id}>
                <button
                  className={`text-sm hover:underline cursor-pointer hover:text-flushOrange-600 ${active === tab.name ? "text-primary rounded-full" : ""
                    }`}
                  onClick={() => handleTabSwitch(tab)}
                >
                  {tab.name}
                </button>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="mt-6">
            {active === "Upcoming Events" && <div><CreatorEventsToAttend /></div>}
            {active === "Past Events" && <div><CreatorPastAttendedEvents /></div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorEventAttendingPage;
