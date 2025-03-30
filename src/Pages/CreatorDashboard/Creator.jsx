import { useState } from 'react';
import CreatorSidebar from '../../Components/Dashboards/Creator/CreatorSidebar';
import NavbarDashboard from '../../Components/Dashboards/NavbarDashboard';
import CreatorDashboard from './CreatorDashboard';

function Creator() {

    const [sidebarOpen, setSidebarOpen] = useState(false)
    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen)
    }

    return (
        <div>
            <div >
                <NavbarDashboard toggleSidebar={toggleSidebar} />

                <div className='flex'>
                    <CreatorSidebar sidebarOpen={sidebarOpen} />

                    <div className="mt-10 px-6 w-full">
                        <p className="text-xl font-medium">Summary of created Events</p>
                        <CreatorDashboard />
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Creator