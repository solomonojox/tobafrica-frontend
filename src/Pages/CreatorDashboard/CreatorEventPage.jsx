import { Link } from "react-router-dom"
import CreatorSidebar from "../../Components/Dashboards/Creator/CreatorSidebar"
import { useState } from "react"
import CreatorUpcomingEvents from "../../Components/Dashboards/Creator/Events/CreatorUpcomingEvents"
import NavbarDashboard from "../../Components/Dashboards/NavbarDashboard"
import CreatorCompletedEvents from "../../Components/Dashboards/Creator/Events/CreatorCompletedEvents"
import CreatorSuspendedEvent from "../../Components/Dashboards/Creator/Events/CreatorSuspendedEvent"
import CreatorCancelledEvents from "../../Components/Dashboards/Creator/Events/CreatorCancelledEvents"

const CreatorEventPage = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen)
    }

    const [active, setActive] = useState(localStorage.getItem('activeCreatorEventTab') || 'Upcoming Events');
    const tabs = [
        { id: 1, name: 'Upcoming Events', active: true },
        { id: 2, name: 'Completed' },
        { id: 3, name: 'Suspended' },
        { id: 4, name: 'Cancelled' }
    ]

    const handleTabSwitch = (item) => {
        setActive(item.name);
        localStorage.setItem('activeCreatorEventTab', item.name);
    };

    return (
        <div >
            <NavbarDashboard toggleSidebar={toggleSidebar} />

            <div className="flex">
                <CreatorSidebar sidebarOpen={sidebarOpen} />
                <div className='mt-10 px-6 w-full'>
                    <div className='flex justify-between items-end gap-16 my-6 border-b pb-6'>
                        <Link to='/create-event' className='h-12 w-40 text-[13px] font-medium rounded-lg bg-secondary flex items-center justify-center '>Create Event</Link>
                        <div className='text-end'>
                            <h1 className='text-2xl font-medium '>Events</h1>
                            <p className='text-[13px'>Your created events are contained here</p>
                        </div>
                    </div>

                    {/* Updated tab container with horizontal scrolling */}
                    <div className='w-full overflow-x-auto'>
                        <div className='flex gap-10 bg-gray-50 border py-2 px-2 rounded-full min-w-max'>
                            {
                                tabs.map(tab => (
                                    <div key={tab.id} className='flex-shrink-0'>
                                        <button
                                            className={`text-sm hover:underline cursor-pointer hover:text-primary whitespace-nowrap ${active === tab.name
                                                ? 'text-primary'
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
                    <div className='mt-6'>
                        {active === "Upcoming Events" && <div><CreatorUpcomingEvents /></div>}
                        {active === "Completed" && <div><CreatorCompletedEvents /></div>}
                        {active === "Suspended" && <div><CreatorSuspendedEvent /></div>}
                        {active === "Cancelled" && <div><CreatorCancelledEvents /></div>}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreatorEventPage