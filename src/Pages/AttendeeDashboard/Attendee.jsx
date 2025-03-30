import { useState } from 'react';
import NavbarDashboard from '../../Components/Dashboards/NavbarDashboard';
import AttendeeDashboard from './AttendeeDashboard';
import AttendeeSidebar from '../../Components/Dashboards/Attendee/AttendeeSidebar';

function Attendee() {

    const [sidebarOpen, setSidebarOpen] = useState(false)
    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen)
    }

    return (
        <div>
            <div >
                <NavbarDashboard toggleSidebar={toggleSidebar} />

                <div className='flex'>
                    <AttendeeSidebar sidebarOpen={sidebarOpen} />

                    <div className="mt-10 px-6 w-full">
                        <p className="text-xl font-medium">Event Summary</p>
                        <AttendeeDashboard />
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Attendee