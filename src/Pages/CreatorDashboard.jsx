;
import { Link } from 'react-router-dom';
import SidebarCreator from '../Dashboards/Sidebar';
import SidebarDesktop from '../Dashboards/SidebarDesktop';
import Tabs from '../Dashboards/Tabs';

import '../Styles/tabs.css'

function CreatorDashboard() {

  return (
    <div>
      <div>
        <div className='sticky top-0 z-50'>
          <SidebarCreator />
        </div>

        <div className='flex'>
          <SidebarDesktop/>
          <div className='px-4 lg:px-6 xl:mx-10 2xl:mx-80 w-[100%] '>
            <div className='flex justify-between gap-16 my-6 border-b pb-6'>
              <Link to='/create-event' className='h-12 w-40 text-[13px] font-medium rounded-lg bg-secondary flex items-center justify-center '>Create Event</Link>
              <div className='text-end'>
                <h1 className='text-2xl font-medium '>Events</h1>
                <p className='text-[13px'>Your created events are contained here</p>
              </div>
            </div>

            <Tabs/>
          </div>
        </div>

      </div>
    </div>
  )
}

export default CreatorDashboard