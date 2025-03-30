import { useState, useEffect, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { QRCodeCanvas } from 'qrcode.react';
import axios from 'axios';
import { AppContext } from '../Context/AppContext';

// AOS
import AOS from 'aos';
import 'aos/dist/aos.css';

// Components
import Navbar from '../Components/Navbar';

// Icons
import { SlCalender } from "react-icons/sl";
import { IoLocationOutline } from "react-icons/io5";
import { IoMdTime } from "react-icons/io";
import { useGetEventsQuery } from '../Services/API/api';

function EventDetails() {
  const { refetch } = useGetEventsQuery(undefined, { skip: false })
  const baseUrl = import.meta.env.VITE_API_BASE_URL
  const { showOverlay, hideOverlay, notifySuccess, notifyError } = useContext(AppContext)
  const navigate = useNavigate();
  const location = useLocation();

  // Initialize event state with proper fallback
  const [event, setEvent] = useState(() => {
    // First check if we have event data in location.state
    if (location.state && location.state.tickets) {
      // Store in localStorage as backup
      localStorage.setItem('currentEvent', JSON.stringify(location.state));
      return location.state;
    }

    // Check if we're returning from login with eventState
    if (location.state && location.state.eventState && location.state.eventState.tickets) {
      localStorage.setItem('currentEvent', JSON.stringify(location.state.eventState));
      return location.state.eventState;
    }

    // Try to get from localStorage as last resort
    const savedEvent = localStorage.getItem('currentEvent');
    if (savedEvent) {
      return JSON.parse(savedEvent);
    }

    // If no event data is available, redirect to events list
    return null; // We'll handle redirect in useEffect
  });

  const [isLoading, setIsLoading] = useState(!event);
  // const [error, setError] = useState(null);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  // Initialize ticketCounts only if event exists
  const [ticketCounts, setTicketCounts] = useState(() => {
    if (event && event.tickets) {
      return event.tickets.map(ticket => ({
        ticketId: ticket.ticketId,
        count: 0,
        category: ticket.category
      }));
    }
    return [];
  });
  console.log(ticketCounts)

  const [ticketAdded, setTicketAdded] = useState(false);
  const [showOrderSummary, setShowOrderSummary] = useState(false);

  useEffect(() => {
    // Handle case when event is null initially
    if (!event) {
      if (location.state) {
        if (location.state.tickets) {
          setEvent(location.state);
        } else if (location.state.eventState && location.state.eventState.tickets) {
          setEvent(location.state.eventState);
        } else {
          // No valid event data, redirect to events page
          navigate('/events');
          return;
        }
      } else {
        // No location state, try localStorage one more time
        const savedEvent = localStorage.getItem('currentEvent');
        if (savedEvent) {
          setEvent(JSON.parse(savedEvent));
        } else {
          // No saved event, redirect to events page
          navigate('/events');
          return;
        }
      }
    }

    // Initialize ticketCounts if event exists but ticketCounts is empty
    if (event && event.tickets && ticketCounts.length === 0) {
      setTicketCounts(event.tickets.map(ticket => ({
        ticketId: ticket.ticketId,
        count: 0,
        category: ticket.category
      })));
    }

    setIsLoading(false);

    window.scrollTo(0, 0);
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
    });
  }, [event, location.state, ticketCounts.length, navigate]);

  // Helper Functions
  const increaseCount = (ticketId) => {
    if (!event || !event.tickets) return;

    setTicketCounts(prevCounts =>
      prevCounts.map(ticket =>
        ticket.ticketId === ticketId && event.tickets.find(t => t.ticketId === ticketId).noOfTickets > ticket.count
          ? { ...ticket, count: ticket.count + 1 }
          : ticket
      )
    );
  };

  const decreaseCount = (ticketId) => {
    setTicketCounts(prevCounts =>
      prevCounts.map(ticket =>
        ticket.ticketId === ticketId && ticket.count > 0
          ? { ...ticket, count: ticket.count - 1 }
          : ticket
      )
    );
  };

  const getTotalPrice = () => {
    if (!event || !event.tickets) return 0;

    return ticketCounts.reduce((total, ticketCount) => {
      const ticketInfo = event.tickets.find(t => t.ticketId === ticketCount.ticketId);
      return total + ticketCount.count * (ticketInfo?.cost || 0);
    }, 0);
  };

  const getTotalCharges = () => {
    if (!event || !event.tickets) return 0;

    return ticketCounts.reduce((total, ticketCount) => {
      const ticketInfo = event.tickets.find(t => t.ticketId === ticketCount.ticketId);
      return (total + ticketCount.count * (ticketInfo?.charge || 0));
    }, 0);
  };

  const getGrandTotal = () => {
    return (getTotalPrice() + getTotalCharges()).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handlePrint = () => {
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.print();
  };

  function formatDate(dateString) {
    const date = new Date(dateString);

    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'long' });
    const year = date.getFullYear();

    const suffix = (day % 10 === 1 && day !== 11) ? 'st' :
      (day % 10 === 2 && day !== 12) ? 'nd' :
        (day % 10 === 3 && day !== 13) ? 'rd' : 'th';

    return `${day}${suffix} ${month} ${year}`;
  }

  function formatTimeTo12Hour(timeString) {
    const date = new Date(`1970-01-01T${timeString}Z`);

    let hours = date.getUTCHours();
    const minutes = date.getUTCMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12;

    const minutesStr = minutes < 10 ? `0${minutes}` : minutes;

    return `${hours}:${minutesStr} ${ampm}`;
  }

  useEffect(() => {
    const hasTickets = ticketCounts.some(ticket => ticket.count > 0);
    setTicketAdded(hasTickets);
  }, [ticketCounts]);

  const handlePurchase = async () => {
    if (!event) return;
    

    try {
      setIsLoading(true);
      showOverlay();

      const ticketsToPurchase = ticketCounts
        .filter(ticket => ticket.count > 0)
        .map(ticket => ({
          category: ticket.category,
          count: ticket.count
        }));

      const purchaseData = {
        eventId: event.eventId,
        tickets: ticketsToPurchase
      };

      const token = localStorage.getItem('tobAfricaJwtToken');

      const response = await axios.post(
        `${baseUrl}/api/ticket/buyTickets`,
        purchaseData,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      // console.log(response.data)
      if (response.data.success) {
        notifySuccess(response.data.msg)
        setPurchaseSuccess(true);
        setShowOrderSummary(true);
        // setTicketCounts(prevCounts =>
        //   prevCounts.map(ticket => ({ ...ticket, count: 0 }))
        // );
        setTicketAdded(false);
        refetch();
      }
    } catch (err) {
      notifyError(err.response.data.msg);
      console.log(err.response);
    } finally {
      setIsLoading(false);
      hideOverlay();
    }
  };

  const handleBuyTickets = () => {
    const token = localStorage.getItem('tobAfricaJwtToken');

    if (!token) {
      // Save current event data before redirecting
      if (event) {
        localStorage.setItem('currentEvent', JSON.stringify(event));
      }

      navigate('/login', {
        state: {
          returnUrl: location.pathname + location.search,
          eventState: event
        }
      });
      return;
    }

    handlePurchase();
  };

  // if (isLoading) {
  //   return (
  //     <div className='overflow-x-hidden'>
  //       <Navbar />
  //       <div className="flex justify-center items-center h-screen">
  //         <p>Loading event details...</p>
  //       </div>
  //     </div>
  //   );
  // }

  if (!event) {
    navigate('/events');
    return null;
  }

  return (
    <div className='overflow-x-hidden'>
      <Navbar />
      <div className='p-4 mb-10 md:p-20 md:flex md:gap-20 '>
        <div data-aos='fade-right' className='rounded-2xl md:w-[500px] md:h-[500px] overflow-hidden'>
          <img src={event.photo} alt="img" className='md:w-[100%] md:h-[100%] object-cover ' />
        </div>

        {/* Event Details */}
        <div className='mt-10 md:mt-0 md:w-[500px]'>
          <div data-aos='fade-left'>
            <h2 className='text-[35px] font-medium '>{event.title}</h2>
            <p>{event.description}</p>
          </div>

          <div className='flex flex-col gap-5 mt-10'>
            <div data-aos='fade-right' className='space-y-4'>
              <div className='flex items-center gap-4'>
                <SlCalender className='text-[30px] ' />
                <p>{formatDate(event.date)}</p>
              </div>
              <div className='flex items-center gap-4'>
                <IoMdTime className='text-[30px] ' />
                <p>{formatTimeTo12Hour(event.time)}</p>
              </div>
              <div className='flex items-center gap-4'>
                <IoLocationOutline className='text-[30px] ' />
                {!event.isPhysical ? <Link className='text-primary' onClick={() => window.open(`https://${event.location}`)}>{event.location}</Link> : <p>{event.location}</p>}
              </div>
            </div>

            {/* Tickets */}
            {event.amount === 'free' || event.amount === 'Free' ? null : (
              <div className='grid gap-4 my-5'>
                <h1 className='font-medium text-[30px] '>Tickets</h1>

                {event.tickets.map(item => {
                  const ticketCount = ticketCounts.find(tc => tc.ticketId === item.ticketId)?.count || 0;
                  const isSoldOut = ticketCount >= item.noOfTickets;

                  return (
                    <div data-aos='fade-right' key={item.ticketId} className='border border-[grey] p-4 rounded-lg flex justify-between'>
                      <div>
                        <h2 className='font-medium text-[18px] '>{item.category}</h2>
                        <p>{item.terms}</p>
                        {isSoldOut && <p className='text-red-500'>Ticket Sold Out</p>}
                      </div>
                      <div>
                        <h2 className='font-medium text-[25px] '>₦{item.cost.toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</h2>
                        <div className='flex items-center gap-4'>
                          <button
                            className={`w-[40px] h-[40px] border border-[grey] rounded-lg ${ticketCount === 0 ? 'opacity-20' : 'opacity-[100]'}`}
                            onClick={() => decreaseCount(item.ticketId)}
                            disabled={ticketCount === 0}
                          >-</button>
                          <p>{ticketCount}</p>
                          <button
                            className={`w-[40px] h-[40px] border border-[grey] rounded-lg ${isSoldOut ? 'opacity-20' : 'opacity-[100]'}`}
                            onClick={() => increaseCount(item.ticketId)}
                            disabled={isSoldOut}
                          >+</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className={`border border-[grey] rounded-lg p-10 grid gap-5 mb-10 ${ticketAdded ? 'block' : 'hidden'}`}>
            {/* Order summary */}
            {ticketCounts.map(ticketCount => {
              const ticketInfo = event.tickets.find(t => t.ticketId === ticketCount.ticketId);
              return (
                ticketCount.count > 0 && (
                  <div key={ticketCount.ticketId} className='border-b pb-2'>
                    <div className='flex justify-between'>
                      <p>{ticketCount.count}X {ticketInfo.category}</p>
                      <p>₦ {(ticketCount.count * ticketInfo.cost).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
                    </div>
                    <div className='flex justify-between'>
                      <p>Charges</p>
                      <p>₦ {(ticketCount.count * ticketInfo.charge).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
                    </div>
                  </div>
                )
              );
            })}

            {/* Total price */}
            <div className='flex justify-between text-[20px] font-medium'>
              <p>Total Price</p>
              <p>₦{getTotalPrice().toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
            </div>

            {/* Total charges */}
            <div className='flex justify-between text-[20px] font-medium'>
              <p>Total Charges</p>
              <p>₦{getTotalCharges().toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
            </div>

            {/* Grand total */}
            <div className='flex justify-between text-[25px] font-medium'>
              <p>Grand Total</p>
              <p>₦ {getGrandTotal()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Buy Now button */}
      <div
        className='px-4 fixed bottom-0 w-[100%]'
        style={{
          transform: ticketAdded ? 'translateY(0)' : 'translateY(100%)',
          transition: 'all 0.8s ease-in-out'
        }}>
        <button
          className={`border bg-primary py-4 px-10 w-[100%] text-white font-medium rounded-full ${isLoading ? 'opacity-100 cursor-not-allowed' : ''}`}
          onClick={handleBuyTickets}
          disabled={isLoading}
        >
          {isLoading ? 'Processing...' : 'Buy Tickets'}
        </button>
      </div>

      {/* Error Message */}
      {/* {error && (
        <div className='fixed top-5 right-5 bg-red-500 text-white p-4 rounded-lg shadow-lg z-50'>
          {error}
          <button
            className='ml-4 font-bold'
            onClick={() => setError(null)}
          >
            ×
          </button>
        </div>
      )} */}

      {/* Order Summary Modal */}
      {showOrderSummary && (
        <div className='fixed top-0 left-0 right-0 bottom-0 flex items-center justify-center bg-black bg-opacity-50 z-50'>
          <div className='bg-white py-6 px-20 rounded-lg printOut'>
            <h2 className='text-2xl font-bold mb-4'>
              {purchaseSuccess ? 'Purchase Successful!' : 'Order Summary'}
            </h2>
            {ticketCounts.map(ticketCount => {
              const ticketInfo = event.tickets.find(t => t.ticketId === ticketCount.ticketId);
              return (
                ticketCount.count > 0 && (
                  <div key={ticketCount.ticketId} className='border-b pb-2'>
                    <p>{ticketCount.count}X {ticketInfo.category}</p>
                    <p>Price: ₦ {(ticketCount.count * ticketInfo.cost).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
                    <p>Charges: ₦ {(ticketCount.count * ticketInfo.charge).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
                  </div>
                )
              );
            })}
            <div className='flex gap-2 justify-between text-[25px] font-medium'>
              <p>Grand Total</p>
              <p>₦{getGrandTotal()}</p>
            </div>
            <div className='flex justify-center mt-4'>
              <QRCodeCanvas value={`Order Summary: ${JSON.stringify({
                eventId: event.eventId,
                eventTitle: event.title,
                tickets: ticketCounts.filter(t => t.count > 0).map(t => ({
                  category: t.category,
                  count: t.count
                })),
                total: getGrandTotal()
              })}`} />
            </div>
            <div className='flex justify-center gap-4 mt-4'>
              <button
                className='border bg-red-500 py-2 px-4 text-white rounded'
                onClick={() => {
                  setShowOrderSummary(false);
                  setPurchaseSuccess(false);
                }}
              >
                Close
              </button>
              {purchaseSuccess && (
                <button
                  className='border bg-blue-500 py-2 px-4 text-white rounded'
                  onClick={handlePrint}
                >
                  Print Ticket
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EventDetails;