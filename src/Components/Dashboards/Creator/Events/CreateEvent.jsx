import CreatorNavbarDashboard from '../../NavbarDashboard';
import CreatorSidebar from '../CreatorSidebar';
import MultiStepForm from './CreateEventComponent/MultiStepForm';

function CreateEvent() {
  return (
    <div className='bg-white'>
      <CreatorNavbarDashboard />

      <div className='flex'>
        <CreatorSidebar />

        <MultiStepForm />
      </div>
    </div>
  )
}

export default CreateEvent