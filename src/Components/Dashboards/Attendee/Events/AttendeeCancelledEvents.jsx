import { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../Context/AppContext";
import { useDispatch } from "react-redux";

// AOS
import AOS from "aos";
import "aos/dist/aos.css";
// import '../../Styles/loader.css'

// Icons
// import { IoTicketOutline } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";
import { IoLocationOutline } from "react-icons/io5";
import { IoMdTime } from "react-icons/io";

// Api
import { api, useGetEventByAttendeeIdQuery } from "../../../../Services/API/api";

const AttendeeCancelledEvents = () => {
  const { formatDate, formatTimeTo12Hour } = useContext(AppContext);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const jwtToken = localStorage.getItem("tobAfricaJwtToken");
  const tobAfricaUserId = jwtToken ? JSON.parse(atob(jwtToken.split(".")[1])).id : null;

  const { data: events, isLoading } = useGetEventByAttendeeIdQuery(tobAfricaUserId);
  // console.log(events?.events);
  const upcomingEvents = events?.events;
  const filteredEvents = upcomingEvents?.filter((event) => event.status === "cancelled");
  // console.log(filteredEvents);
  const sortedEvents = [...(filteredEvents || [])].sort((a, b) => new Date(b.date) - new Date(a.date));

  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: false,
    });
  }, []);

  return (
    <div className="relative p-4 xl:p-10">
      {isLoading && (
        <div className="flex absolute top-0 left-0 items-center justify-center w-full h-full bg-[#fff] opacity-100 z-30">
          <div className="bg-white w-[100px] h-[100px] items-center justify-center flex flex-col rounded-lg">
            <div className=" flex flex-col ">
              <div className="loader"></div>
            </div>
            <p className="text-[10px] text-center italic">...loading</p>
          </div>
        </div>
      )}

      {sortedEvents?.length > 0 ? (
        <div className="flex flex-wrap gap-8 justify- md:gap-6 lg:gap-12 xl:gap-10 ">
          {sortedEvents.map((event) => {
            return (
              <div
                // data-aos="fade-up"
                key={event._id}
                className="w-[100%] md:w-[330px] flex flex-col justify-center overflow-hidden rounded-2xl border transition-all bg-white space-y-1 "
              >
                <div className="h-[200px] lg:h-[200px] w-[100%] overflow-hidden ">
                  <img src={event.photo} alt="img" className="object-cover w-[100%] h-[100%] " />
                </div>
                <div className="px-2 py-2 w-[100%] h-[100px] border-b">
                  <h1 className="font-medium text-[12px] ">{event.title}</h1>
                  <div className="flex items-center gap-2">
                    <SlCalender />
                    <p className="text-[12px] md:text-[12px]">{formatDate(event.date)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <IoLocationOutline />
                    <p className="text-[12px]">{event.location}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <IoMdTime />
                    <p className="text-[12px]">{formatTimeTo12Hour(event.time)}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div
                    onClick={() => {
                      navigate(`/creator-dashboard/events/details/${event.eventId}`, {
                        state: event.eventId,
                      });
                      dispatch(api.endpoints.getEventById.initiate(event.eventId));
                    }}
                    className="flex items-center bg-gradient-to-br w-full cursor-pointer justify-center text-primary font-medium py-2 hover:bg-primary/10"
                  >
                    <p>View details</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p>No data found</p>
      )}
    </div>
  );
};

export default AttendeeCancelledEvents;