import { useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { AppContext } from '../Context/AppContext';
// import axios from 'axios';

// components
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ScrollToTopButton from '../Components/GoToTop';
import { eventData } from '../Components/event_details/allEventData';
import { services } from '../Components/Services/ServicesDetails';

// Icons
import { FaArrowRightLong } from "react-icons/fa6";
import { IoTicketOutline, IoLocationOutline } from "react-icons/io5";
import { IoMdTime } from "react-icons/io";
import { SlCalender } from "react-icons/sl";
// import { IoIosCheckmarkCircle } from "react-icons/io";

import '../Styles/style.css';
import '../Styles/alertLoader.css';

function HomePage() {
  // const baseUrl = import.meta.env.VITE_API_BASE_URL
  const tobAfricaUserId = JSON.parse(localStorage.getItem('tobAfricaUserId'));
  // console.log(tobAfricaUserId)
  const tobAfricaUserAccountType = localStorage.getItem('tobAfricaUserAccountType');
  const navigate = useNavigate();
  const { notifyInfo } = useContext(AppContext);

  const handleEvent = (id) => {
    const singleEventData = eventData.find((event) => event.id === id);

    navigate(`/event-details?event=${id}`, { state: singleEventData });
  };

  eventData.sort((a, b) => b.id - a.id)
  const eventToDisplay = eventData.slice(0, 6);

  const handleCreateEventButton = () => {
    if (tobAfricaUserId) {
      if (tobAfricaUserAccountType === 'creator') {
        navigate('/create-event')
      } else if (tobAfricaUserAccountType === 'attendee') {
        notifyInfo('Upgrade to creator in your profile to create an event', { autoClose: 4000 });
      }
    } else if (!tobAfricaUserId) {
      navigate('/creator-signup', { state: 'creator' })
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: false,
    });
  }, []);

  return (
    <div>

      <Navbar />
      <div className='overflow-x-hidden'>
        <div className='heroIntro h-[85vh] text-white flex items-center justify-center bg-primary '>
          <div data-aos='fade-right' className='flex flex-col items-left justify-center px-3 md:items-center md:text-center md:px-8'>
            <h1 className='text-[40px] font-medium md:text-[40px] lg:text-[50px] xl:text-[60px]'><span className='text-secondary'>tobAfrica</span> is here to make your transactions seamless and your events visible to the world</h1>
            <p className='text-[18px] my-[20px] md:text-[25px]'>Start selling your Event Tickets</p>
            <button onClick={handleCreateEventButton} to='/' className='hover:scale-[1.02] hover:bg-[#ffd737] py-3 px-10 bg-secondary text-primary font-medium rounded-lg shadow-lg w-[200px]'
              style={{ transition: 'all 0.6s ease' }}>Create an Event</button>
          </div>
        </div>

        {/* Trusted by */}
        <div className='bg-[white] h-[400px] flex gap-10 flex-col items-center justify-center py-20'>
          <h2 className='text-center text-[30px] font-medium text-primary'>They trusted us with their events</h2>
          <div className='grid grid-cols-2 gap-8 mt-10 mb-0 z-0 lg:grid-cols-4 mx-5'>
            <img src="./images/lagos.png" alt="lagos" className='w-[80px] sm:w-[100px] grayscale hover:grayscale-0 transition duration-150 ease-out hover:ease-in' />
            <img src="./images/firstbank.png" alt="firstbank" className='w-[120px] sm:w-[150px] grayscale hover:grayscale-0 transition duration-150 ease-out hover:ease-in' />
            <img src="./images/gtco.png" alt="gtco" className='w-[80px] sm:w-[100px] grayscale hover:grayscale-0 transition duration-150 ease-out hover:ease-in' />
            <img src="./images/interswitch.png" alt="interswitch" className='w-[150px] sm:w-[180px] grayscale hover:grayscale-0 transition duration-150 ease-out hover:ease-in' />
          </div>
        </div>

        <ScrollToTopButton />

        {/* Events */}
        <div className='bg-[white] rounded-bl-[100px] mb-20 pb-[80px] px-5 flex flex-col justify-center items-center md:rounded-bl-[200px] '>
          <h1 className='text-center font-medium text-[24px] md:text-[30px] pb-10 text-[black]'>Upcoming Events</h1>
          <div className='flex flex-wrap gap-8 justify-center md:gap-6 lg:gap-2 xl:gap-10 '>

            {/* 1 */}
            {eventToDisplay.map((event) => {
              return (
                <motion.div
                  data-aos='fade-up'
                  key={event.id}
                  className='w-[100%] md:w-[340px] flex flex-col justify-center overflow-hidden rounded-2xl border transition-all '
                  whileTap={{ scale: 0.9 }}>
                  <div className='h-[300px] w-[100%] overflow-hidden '>
                    <img src={event.image} alt="img" className='object-cover w-[100%] h-[100%] ' />
                  </div>
                  <div className='px-2 space-y-1 py-2 w-[100%] h-[130px] border-b'>
                    <h1 className='font-medium text-[14px] md:text-[18px] leading-5 '>{event.title}</h1>
                    <div className='flex items-center gap-2'>
                      <SlCalender />
                      <p className='text-[12px] md:text-[14px]'>{event.date}</p>
                    </div>
                    <div className='flex items-center gap-2'>
                      <IoLocationOutline />
                      <p className='text-[12px] md:text-[14px]'>{event.location}</p>
                    </div>
                    <div className='flex items-center gap-2'>
                      <IoMdTime />
                      <p className='text-[12px] md:text-[14px]'>{event.time}</p>
                    </div>
                  </div>
                  <div className='flex items-center justify-between px-4 py-4'>
                    <div className='flex items-center'>
                      <IoTicketOutline className='text-[25px]' />
                      <p className='text-[18px] font-medium '>${event.amount}</p>
                    </div>
                    <p onClick={() => { handleEvent(event.id) }} className='flex items-center gap-4 text-white hover:cursor-pointer hover:text-secondary bg-primary px-4 py-2 rounded-xl'>Buy tickets <FaArrowRightLong /></p>
                  </div>
                </motion.div>
              )
            })}


          </div>
          <Link to='/all-events' className='transition-all hover:bg-[#f1c064] py-2 px-20 bg-secondary text-primary font-medium rounded-lg shadow-lg flex justify-center items-center gap-2 mt-10'>View all events <FaArrowRightLong /></Link>

        </div>

        {/* We got You covered */}
        <div className='grid'>
          <h1 className='font-medium px-10 text-center text-[18px] sm:text-[30px]'>Whatever you organise, {`we've`} got you covered</h1>
          <div className='grid gap-8 p-5 md:grid-cols-2 md:p-20 lg:grid-cols-3'>

            {services.map(service => {
              return (
                <div data-aos='fade-up' key={service.id} className='bg-white text-center md:hover:scale-[1.05] gycovered'>
                  <div className='w-[100%] h-[300px] overflow-hidden '>
                    <img src={service.thumb} alt="" className='w-[100%] h-[100%] object-cover ' />
                  </div>
                  <p className='py-2'>{service.title}</p>
                </div>
              )
            })}

          </div>
        </div>

        {/* Testimonial */}
        <div className='bg-[white] pt-[50px] pb-[50px] flex flex-col justify-center items-center px-4 md:px-5'>
          <div className='grid justify-items-center'>
            <h1 className='text-center font-medium text-[30px] text-primary'>What our clients say</h1>
            <p className='pb-20 text-center md:px-20'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>

            <div className='grid gap-20 justify-center md:grid-cols-2 md:gap-8'>

              <div data-aos='fade-right' className='w-[100%] h-[350px] bg-[#f4f4f5] md:bg-primary flex flex-col items-center justify-center text-center p-5 relative rounded-3xl md:w-[350px] lg:w-[400px]'>
                <div className='testImage w-[150px] h-[150px] md:w-[200px] md:h-[200px] rounded-full overflow-hidden absolute -top-14'>
                  <img src="./images/homeherobg2.jpg" alt="" />
                </div>
                <h3 className='text-center font-medium text-yellow-400 md:mt-20'>Lorem ipsum dolor</h3>
                <p className='md:text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
              </div>

              <div data-aos='fade-left' className='w-[100%] h-[350px] bg-[#f4f4f5] md:bg-primary flex flex-col items-center justify-center text-center p-5  relative rounded-3xl md:w-[350px] lg:w-[400px]'>
                <div className='testImage w-[150px] h-[150px] md:w-[200px] md:h-[200px] rounded-full overflow-hidden absolute -top-14'>
                  <img src="./images/homeherobg.jpg" alt="" />
                </div>
                <h3 className='text-center font-medium text-yellow-400 md:mt-20'>Lorem ipsum dolor</h3>
                <p className='md:text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis incidunt accusamus explicabo.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default HomePage