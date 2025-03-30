import { useEffect, useState, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
// import { AppContext } from '../Context/AppContext';

import { useGetEventsQuery } from '../Services/API/api';

// AOS
// import AOS from 'aos';
import 'aos/dist/aos.css';

// Styles
import '../Styles/eventTab.css';
import '../Components/event_details/Components/eventpage.css';
import '../Styles/loader.css';

// Components
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ScrollToTopButton from '../Components/GoToTop';
// import Loader from '../Components/Loader'; // Assuming you create a reusable Loader component

// Icons
import { FaArrowRightLong } from "react-icons/fa6";
import { IoTicketOutline } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";
import { IoLocationOutline } from "react-icons/io5";
import { IoMdTime } from "react-icons/io";

// Constants
const EVENTS_PER_PAGE = 6;

// Utils
const formatDate = (dateString) => {
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.toLocaleString('en-US', { month: 'long' });
  const year = date.getFullYear();

  const suffix = (day % 10 === 1 && day !== 11) ? 'st' :
    (day % 10 === 2 && day !== 12) ? 'nd' :
      (day % 10 === 3 && day !== 13) ? 'rd' : 'th';

  return `${day}${suffix} ${month} ${year}`;
};

const formatTimeTo12Hour = (timeString) => {
  const date = new Date(`1970-01-01T${timeString}Z`);
  let hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12 || 12;
  const minutesStr = minutes < 10 ? `0${minutes}` : minutes;

  return `${hours}:${minutesStr} ${ampm}`;
};

function EventPage() {
  const { data: myevents, isLoading } = useGetEventsQuery(undefined, { skip: false });
  const displayEvent = myevents?.events
  const filteredEvents = useMemo(() => {
    return displayEvent?.filter((event) => event.status === "upcoming");
  }, [displayEvent]);
  // console.log(filteredEvents)

  // const { showOverlay, hideOverlay } = useContext(AppContext)
  const navigate = useNavigate();

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [currentEvents, setCurrentEvents] = useState([]);
  const [hidePaginationOnFiltered, setHidePaginationOnFiltered] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  // useEffect(() => {
  //   // window.scrollTo(0, 0);
  //   AOS.init({
  //     duration: 500,
  //     easing: "ease-in-out",
  //     once: false,
  //   });
  // }, []);

  // Memoize event categories to prevent unnecessary re-calculation
  const eventCategories = useMemo(() => {
    return [...new Set(filteredEvents?.map(event => event.category))];
  }, [filteredEvents]);

  // Calculate pagination info based on current events and filters
  const indexOfLastEvent = currentPage * EVENTS_PER_PAGE;
  const indexOfFirstEvent = indexOfLastEvent - EVENTS_PER_PAGE;

  useEffect(() => {
    if (activeCategory === 'all' && filteredEvents) {
      setCurrentEvents(filteredEvents?.slice(indexOfFirstEvent, indexOfLastEvent));
    }
  }, [indexOfFirstEvent, indexOfLastEvent, filteredEvents, activeCategory]);

  const pageNumbers = useMemo(() => {
    const numbers = [];
    for (let i = 1; i <= Math.ceil(filteredEvents?.length / EVENTS_PER_PAGE); i++) {
      numbers.push(i);
    }
    return numbers;
  }, [filteredEvents?.length]);

  // Filter handlers
  const handleFilteredEvents = useCallback((category) => {
    const filtered = displayEvent?.filter((event) =>
      event.status === "upcoming" && event.category === category
    );
    setCurrentEvents(filtered);
    setHidePaginationOnFiltered(true);
    setActiveCategory(category);
  }, [displayEvent]);

  const showAllEvents = useCallback(() => {
    if (filteredEvents) {
      setCurrentEvents(filteredEvents.slice(indexOfFirstEvent, indexOfLastEvent));
    }
    setHidePaginationOnFiltered(false);
    setActiveCategory('all');
    setCurrentPage(1);
  }, [filteredEvents, indexOfFirstEvent, indexOfLastEvent]);

  // Navigate to event details
  const navigateToEventDetails = useCallback((eventId) => {
    const singleEventData = filteredEvents?.find((event) => event.eventId === eventId);
    navigate(`/event-details?event=${eventId}`, { state: singleEventData });
  }, [filteredEvents, navigate]);

  // Pagination handlers
  const handlePrevPage = useCallback(() => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  }, []);

  const handleNextPage = useCallback(() => {
    setCurrentPage(prev => Math.min(prev + 1, pageNumbers.length));
  }, [pageNumbers.length]);

  const goToPage = useCallback((pageNumber) => {
    setCurrentPage(pageNumber);
  }, []);

  // Memoized event card rendering
  const renderEventCard = useCallback((event) => (
    <div
      // data-aos='fade-up'
      key={event.eventId}
      className='w-full md:w-[340px] lg:w-[350px] flex flex-col justify-center overflow-hidden rounded-2xl border transition-all hover:shadow-lg'
    >
      <div className='h-[300px] w-full overflow-hidden'>
        <img src={event.photo} alt={event.title} className='object-cover w-full h-full transition-transform hover:scale-105 duration-300' />
      </div>
      <div className='px-4 py-3 w-full h-[130px] border-b'>
        <h1 className='font-medium text-[12px] md:text-[14px] leading-5 mb-2'>{event.title}</h1>
        <div className='flex items-center gap-2 mb-1'>
          <SlCalender className="text-gray-600" />
          <p className='text-[12px] md:text-[14px]'>{formatDate(event.date)}</p>
        </div>
        <div className='flex items-center gap-2 mb-1'>
          <IoLocationOutline className="text-gray-600" />
          <p className='text-[12px] md:text-[14px]'>{event.location}</p>
        </div>
        <div className='flex items-center gap-2'>
          <IoMdTime className="text-gray-600" />
          <p className='text-[12px] md:text-[14px]'>{formatTimeTo12Hour(event.time)}</p>
        </div>
      </div>
      <div className='flex items-center justify-between px-4 py-4'>
        <div className='flex items-center'>
          <IoTicketOutline className='text-[18px] text-gray-700' />
          <p className='text-[14px] font-medium ml-1'>{event.amount}</p>
        </div>

        <button
          onClick={() => navigateToEventDetails(event.eventId)}
          className='flex items-center gap-2 text-white text-xs bg-primary px-4 py-2 rounded-xl hover:bg-blue-900 transition-colors'
          aria-label={event.amount?.toLowerCase() === 'free' ? 'View details' : 'Buy tickets'}
        >
          {event.amount?.toLowerCase() === 'free' ? 'View details' : 'Buy tickets'} <FaArrowRightLong />
        </button>
      </div>
    </div>
  ), [navigateToEventDetails]);

  // Loading state UI
  if (isLoading) {
    return (
      <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50'>
        <div className='bg-white w-[100px] h-[100px] flex flex-col items-center justify-center rounded-lg'>
          <div className="loader"></div>
          <p className='text-[10px] text-center italic mt-2'>...loading</p>
        </div>
      </div>
    );
  }

  // Error state UI
  // if (error && !isLoading) {
  //   return (
  //     <div className="flex flex-col items-center justify-center min-h-screen">
  //       <h2 className="text-2xl text-red-600 mb-4">Error loading events</h2>
  //       <p className="mb-4">{error.toString()}</p>
  //       <button 
  //         onClick={fetchEvents}
  //         className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
  //       >
  //         Try Again
  //       </button>
  //     </div>
  //   );
  // }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <ScrollToTopButton />

      {/* Header */}
      <div className="event-header h-screen w-full text-white flex flex-col items-center justify-center">
        <h1 className='text-[8vmax] font-bold text-center'>EXPLORE ALL EVENTS</h1>
      </div>

      {/* Main content */}

      <main className="flex-grow">
        {/* Filter by category */}
        <div className='flex flex-wrap gap-4 mt-10 mx-5 md:mx-10 lg:mx-[14.5%] xl:mx-[6.5%] xl2:mx-[12%] 2xl:mx-[6.5%]'>
          <button
            className={`py-2 px-10 rounded-full border border-[#b4b4b499] transition-all ${activeCategory === 'all' ? 'bg-secondary' : 'hover:bg-gray-100'}`}
            onClick={showAllEvents}
          >
            All
          </button>

          {eventCategories.map((category) => (
            <button
              key={category}
              className={`py-2 px-10 rounded-full border border-[#b4b4b499] transition-all ${activeCategory === category ? 'bg-secondary' : 'hover:bg-gray-100'}`}
              onClick={() => handleFilteredEvents(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Event List */}
        <div className='my-10 px-5'>
          {currentEvents?.length > 0 ? (
            <div className='flex flex-wrap gap-8 justify-center md:gap-6 lg:gap-12 xl:gap-10'>
              {currentEvents?.map(renderEventCard)}
            </div>
          ) : (
            <div className='text-center text-[20px] font-bold italic text-red-600 py-10'>
              No events found
            </div>
          )}

          {/* No results message when filtered */}
          {currentEvents?.length === 0 && filteredEvents?.length > 0 && (
            <div className='text-center text-[20px] font-medium text-gray-600 py-10'>
              {`No events found in the "${activeCategory}" category`}
            </div>
          )}
        </div>

        {/* Pagination */}
        {!hidePaginationOnFiltered && currentEvents?.length > 0 && filteredEvents?.length > EVENTS_PER_PAGE && (
          <div className='flex gap-4 justify-center mb-20 text-lg pb-10'>
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className={`border border-black rounded-full w-10 h-10 flex items-center justify-center ${currentPage === 1 ? 'opacity-25 cursor-not-allowed' : 'hover:bg-gray-100'}`}
              aria-label="Previous page"
            >
              &lt;
            </button>

            {pageNumbers.map((number) => (
              <button
                key={number}
                onClick={() => goToPage(number)}
                className={`w-10 h-10 flex items-center justify-center rounded-full transition-all ${currentPage === number ? 'bg-secondary border border-blue-900' : 'hover:bg-gray-100'}`}
                aria-label={`Page ${number}`}
                aria-current={currentPage === number ? 'page' : undefined}
              >
                {number}
              </button>
            ))}

            <button
              onClick={handleNextPage}
              disabled={currentPage === pageNumbers.length}
              className={`border border-black rounded-full w-10 h-10 flex items-center justify-center ${currentPage === pageNumbers.length ? 'opacity-25 cursor-not-allowed' : 'hover:bg-gray-100'}`}
              aria-label="Next page"
            >
              &gt;
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default EventPage;