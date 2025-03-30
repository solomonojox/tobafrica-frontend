
import { Link, useNavigate } from 'react-router-dom';
import '../Styles/style.css';
import { assets } from '../assets/assets';

// Icons
import { FaUserCheck, FaUserGear } from "react-icons/fa6";


function Signup() {
  const navigate = useNavigate()
  return (
    <div className='body p-5 bg-primary h-[100dvh] flex items-center justify-center '>
      <div className="container bg-[white] rounded-2xl py-4 px-8 md:w-[500px] ">
        <img src={assets.logo} alt="logo" className='w-[100px] h-[80px] ' />
        <h1 className='text-[30px] font-medium my-8 md:my-4 '>Hi There</h1>
        <p className='mb-8'>Kindly select an option below</p>
        
        <div className='flex flex-col  gap-4'>
          <div className='flex gap-4 border rounded-lg p-5 cursor-pointer hover:text-primary transition-colors hover:bg-amber-200'
            onClick={() => navigate('/creator-signup', {state: 'creator'})}>
            <FaUserGear className='rounded-full w-[40px] h-[40px] p-2 text-primary border' />
            <div>
              <p >Event Creator</p>
              <p className='text-[12px]'>Sign up as an event creator</p>
            </div>
          </div>

          <div className='flex items-center gap-4 border rounded-lg p-5 cursor-pointer hover:text-primary transition-colors hover:bg-amber-200'
            onClick={() => navigate('/attendee-signup', {state: 'attendee'})}>
            <FaUserCheck className='rounded-full w-[40px] h-[40px] p-2 text-primary border' />
            <div>
              <p >Event Attendee</p>
              <p className='text-[12px]'>Sign up as an event creator</p>
            </div>
          </div>
        </div>
        
        <p className='text-center my-16 md:my-10'>Do you have an account? <Link to="/login" className='text-primary transition-colors hover:text-amber-500 font-medium'>Login</Link></p>
      </div>
    </div>
  )
}

export default Signup