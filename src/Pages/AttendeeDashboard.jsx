import SidebarCreator from '../Dashboards/Sidebar.jsx';
import Tabs from '../Dashboards/Tabs.jsx';

function AttendeeDashboard() {
  return (
    <div>
      <div>
        <div className='sticky top-0 z-50'>
          <SidebarCreator />
        </div>

        <div className='px-4 lg:px-10 xl:mx-10 w-[100%]'>
          <div className='flex justify-between gap-16 my-6 border-b pb-6'>
            <div >
              <h1 className='text-2xl font-medium'>Events</h1>
              <p className='text-[13px'>Your purchased events are contained here</p>
            </div>
          </div>
          
          <Tabs />
        </div>
      </div>
    </div>
  )
}

export default AttendeeDashboard 