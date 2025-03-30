/* eslint-disable no-unused-vars */
import { useState, useContext } from "react";
import { useLocation } from "react-router-dom";
// import axios from 'axios';
import { AppContext } from "../../../../Context/AppContext";
import { useGetEventByIdQuery } from "../../../../Services/API/api";

import { AiOutlineCalendar, AiOutlineClockCircle, AiOutlineEnvironment } from "react-icons/ai";
import { IoIosArrowBack } from "react-icons/io";
import { FaRegClipboard, FaRegFlag } from "react-icons/fa";

import CreatorSidebar from "../CreatorSidebar";
import CreatorNavbarDashboard from "../../NavbarDashboard";
import FormTwo from "./CreateEventComponent/FormTwo";

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import axios from "axios";
import ConfirmationModal from "../../../../Ui/ConfirmationModal";
import EventAttendeeTable from "./EventAttendeeTable";

const CreatorEventDetailsPage = () => {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const { formatDate, formatAmount, showOverlay, hideOverlay, notifyError, notifySuccess } = useContext(AppContext);
  const { state } = useLocation();
  const eventId = state;
  const [addTicketModal, setAddTicketModal] = useState(false);

  const { data: event, refetch, isLoading } = useGetEventByIdQuery(eventId);

  const eventData = event?.event;
  const tickets = event?.event.tickets;
  const attendees = event?.event?.attendees;
  // console.log(eventData)

  const handleTicketCreated = () => {
    refetch();
  };

  function formatTimeTo12Hour(timeString) {
    const date = new Date(`1970-01-01T${timeString}Z`); // Use a dummy date to parse the time

    let hours = date.getUTCHours();
    const minutes = date.getUTCMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";

    // Convert 24-hour time to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'

    // Format minutes to always be two digits
    const minutesStr = minutes < 10 ? `0${minutes}` : minutes;

    return `${hours}:${minutesStr} ${ampm}`;
  }

  const getGradient = (index) => {
    const gradients = [
      "linear-gradient(to right, #ff7e5f, #feb47b)", // Orange-pink
      "linear-gradient(to right, #6a11cb, #2575fc)", // Purple-blue
      "linear-gradient(to right, #43cea2, #185a9d)", // Green-blue
      "linear-gradient(to right, #ff9966, #ff5e62)", // Peach-red
      "linear-gradient(to right, #8e2de2, #4a00e0)", // Purple-dark purple
      "linear-gradient(to right, #f12711, #f5af19)", // Orange-red
      "linear-gradient(to right, #00c6ff, #0072ff)", // Light-blue-dark blue
    ];
    return gradients[index % gradients.length];
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Process data for charts
  const processData = (data) => {
    return data?.map((ticket) => ({
      name: ticket.category,
      sold: ticket.salesData.noOfTicketsSold,
      remaining: ticket.noOfTicketsRemaining,
      totalSales: ticket.salesData.totalSales,
      totalCharge: ticket.salesData.totalCharge,
    }));
  };

  const processRevenueData = (data) => {
    const revenueByCategory = {};

    data?.forEach((ticket) => {
      if (!revenueByCategory[ticket.category]) {
        revenueByCategory[ticket.category] = 0;
      }
      revenueByCategory[ticket.category] += ticket.salesData.totalSales;
    });

    return Object.keys(revenueByCategory).map((category) => ({
      name: category,
      value: revenueByCategory[category],
    }));
  };

  const processChargeCostData = (data) => {
    return data?.map((ticket) => ({
      cost: ticket.cost,
      charge: ticket.charge,
      category: ticket.category,
    }));
  };

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  const chartData = processData(tickets);
  const revenueData = processRevenueData(tickets);
  const chargeCostData = processChargeCostData(tickets);

  const completEvent = async () => {
    showOverlay();
    try {
      await axios.put(`${baseUrl}/api/event/complete`, { eventId }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("tobAfricaJwtToken")}`,
        },
      });
      refetch();
      notifySuccess("Event completed successfully!");
    } catch (error) {
      console.error("Error suspending event:", error);
      notifyError(error?.response?.data?.msg || "An error occurred while completing the event.");
    } finally {
      hideOverlay();
    }
  };

  const suspendEvent = async () => {
    showOverlay();
    try {
      await axios.put(`${baseUrl}/api/event/suspend`, { eventId }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("tobAfricaJwtToken")}`,
        },
      });
      refetch();
      notifySuccess("Event suspended successfully!");
    } catch (error) {
      // console.error("Error suspending event:", error);
      notifyError(error?.response?.data?.msg || "An error occurred while suspending the event.");
    } finally {
      hideOverlay();
    }
  };

  const cancelEvent = async () => {
    showOverlay();
    try {
      await axios.put(`${baseUrl}/api/event/cancel`, { eventId }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("tobAfricaJwtToken")}`,
        }
      });
      refetch();
      notifySuccess("Event cancelled successfully!");
    } catch (error) {
      console.error("Error suspending event:", error);
      notifyError(error?.response?.data?.msg || "An error occurred while cancelling the event.");
    } finally {
      hideOverlay();
    }
  };

  if (isLoading) {
    return (
      <div>
        <CreatorNavbarDashboard toggleSidebar={toggleSidebar} />

        <div className="flex">
          <CreatorSidebar sidebarOpen={sidebarOpen} />

          <div className="bg-gray-50 min-h-screen p-6 w-full">
            <div className="container mx-auto">
              {/* Back button skeleton */}
              <div className="flex gap-2 items-center mb-4 w-20">
                <div className="h-6 w-6 bg-gray-300 rounded-full animate-pulse"></div>
                <div className="h-4 w-12 bg-gray-300 rounded animate-pulse"></div>
              </div>

              {/* Header skeleton */}
              <div className="bg-white shadow rounded-lg p-6 mb-6 animate-pulse">
                <div className="h-8 w-1/3 bg-gray-300 rounded mb-2"></div>
                <div className="h-4 w-2/3 bg-gray-300 rounded"></div>
              </div>

              {/* Button skeletons */}
              <div className="mb-4 space-x-4 flex">
                <div className="h-10 w-32 bg-gray-300 rounded animate-pulse"></div>
                <div className="h-10 w-32 bg-gray-300 rounded animate-pulse"></div>
                <div className="h-10 w-32 bg-gray-300 rounded animate-pulse"></div>
              </div>

              {/* Event details skeleton */}
              <section className="flex flex-col gap-6 mb-6">
                <div className="bg-gradient-to-br from-gray-100 to-white shadow-xl rounded-lg p-8 w-full animate-pulse">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-12 w-12 bg-gray-300 rounded-full"></div>
                    <div className="h-6 w-48 bg-gray-300 rounded"></div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className="h-12 w-12 bg-gray-300 rounded-full"></div>
                        <div className="flex-1">
                          <div className="h-4 w-20 bg-gray-300 rounded mb-2"></div>
                          <div className="h-6 w-32 bg-gray-300 rounded"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ticket cards skeleton */}
                <div className="flex flex-wrap gap-4 items-center">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="shadow rounded-lg p-6 w-60 h-32 bg-gray-300 animate-pulse"></div>
                  ))}
                </div>
              </section>

              {/* Charts skeleton */}
              <div className="grid lg:grid-cols-2 gap-4 mb-6">
                <div className="bg-white p-4 rounded-lg h-96 animate-pulse">
                  <div className="h-6 w-48 bg-gray-300 rounded mb-4"></div>
                  <div className="h-full w-full bg-gray-200 rounded"></div>
                </div>
                <div className="bg-white p-4 rounded-lg h-96 animate-pulse">
                  <div className="h-6 w-48 bg-gray-300 rounded mb-4"></div>
                  <div className="h-full w-full bg-gray-200 rounded"></div>
                </div>
              </div>

              {/* Scatter chart skeleton */}
              <div className="bg-white p-4 rounded-lg h-96 animate-pulse mb-6">
                <div className="h-6 w-48 bg-gray-300 rounded mb-4"></div>
                <div className="h-full w-full bg-gray-200 rounded"></div>
              </div>

              {/* Attendee table skeleton */}
              <div className="bg-white shadow rounded-lg p-6 animate-pulse">
                <div className="h-6 w-48 bg-gray-300 rounded mb-4"></div>
                <div className="space-y-4">
                  <div className="h-10 bg-gray-200 rounded"></div>
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-16 bg-gray-100 rounded"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <CreatorNavbarDashboard toggleSidebar={toggleSidebar} />

      <div className="flex">
        <CreatorSidebar sidebarOpen={sidebarOpen} />

        <div className="bg-gray-50 min-h-screen p-6 w-full">
          <div className="container mx-auto">
            {/* onClick={() => window.history.back()} */}
            <div className="flex gap-2 items-center mb-4 w-20 cursor-pointer" onClick={() => window.history.back()}>
              <IoIosArrowBack className="text-2xl" />
              <p className="font-semibold">Back</p>
            </div>
            {/* Header Section */}
            <header className="bg-white shadow rounded-lg p-6 mb-6">
              <h1 className="text-2xl font-bold text-gray-800">Event Insights</h1>
              <p className="text-gray-600">Here are the details and insights for your event.</p>
            </header>

            <div className="mb-4 flex flex-wrap gap-2 lg:gap-4">
              {eventData?.amount !== "free" ? (
                <button
                  className="bg-primary hover:bg-primary/80 text-white py-2 px-4 rounded"
                  onClick={() => setAddTicketModal(true)}
                >
                  Add More Tickets
                </button>
              ) : null}
              {addTicketModal && (
                <div className="fixed top-0 left-0 right-0 bottom-0 bg-black px-2 lg:px-20 bg-opacity-50 flex items-center justify-center z-50">
                  <div className="bg-white p-4 lg:px-10 relative w-full">
                    <FormTwo
                      more={"more"}
                      setAddTicketModal={setAddTicketModal}
                      eventId={eventId}
                      onTicketCreated={handleTicketCreated}
                    />
                  </div>
                </div>
              )}

              <ConfirmationModal
                triggerButton={
                  <button className="bg-green-500 hover:bg-green-400 transition-colors text-white px-4 py-2 rounded">
                    Complete Event
                  </button>
                }
                onConfirm={completEvent}
                title="Complete Event"
                message="Are you sure you want to complete this event? The event will be marked completed."
                confirmText="Complete Event"
                cancelText="Cancel"
                alternativeBg="bg-green-500 hover:bg-green-400"
              />
              <ConfirmationModal
                triggerButton={
                  <button className="bg-yellow-500 hover:bg-yellow-400 transition-colors text-white px-4 py-2 rounded">
                    Suspend Event
                  </button>
                }
                onConfirm={suspendEvent}
                title="Suspend Event"
                message="Are you sure you want to suspend this event? The event will be temporarily disabled."
                confirmText="Suspend"
                cancelText="Keep Active"
                alternativeBg="bg-yellow-500 hover:bg-yellow-400"
              />
              <ConfirmationModal
                triggerButton={
                  <button className="bg-red-500 hover:bg-red-400 transition-colors text-white px-4 py-2 rounded">
                    Cancel Event
                  </button>
                }
                onConfirm={cancelEvent}
                title="Suspend Event"
                message="Are you sure you want to cancel this event? The event will be permanently disabled."
                confirmText="Cancel Event"
                cancelText="Keep Active"
              />
            </div>

            {/* Event Overview */}
            <section className="flex flex-col gap-6 mb-6">
              <div className="bg-gradient-to-br from-gray-100 to-white shadow-xl rounded-lg p-8 w-full ">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-blue-500 text-white p-3 rounded-full">
                    <FaRegClipboard className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Event Details</h2>
                </div>

                {/* Event Details */}
                <div className="flex flex-col gap-6 md:grid md:grid-cols-2 md:gap-6">
                  {/* Title */}
                  <div className="flex items-center gap-4">
                    <div className="bg-gray-200 p-3 rounded-full">
                      <FaRegClipboard className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Title</p>
                      <p className="text-lg font-medium text-gray-900">{eventData?.title}</p>
                    </div>
                  </div>

                  {/* Date */}
                  <div className="flex items-center gap-4">
                    <div className="bg-gray-200 p-3 rounded-full">
                      <AiOutlineCalendar className="h-5 w-5 text-green-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Date</p>
                      <p className="text-lg font-medium text-gray-900">
                        {formatDate(eventData?.date)}
                      </p>
                    </div>
                  </div>

                  {/* Time */}
                  <div className="flex items-center gap-4">
                    <div className="bg-gray-200 p-3 rounded-full">
                      <AiOutlineClockCircle className="h-5 w-5 text-yellow-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Time</p>
                      <p className="text-lg font-medium text-gray-900">
                        {formatTimeTo12Hour(eventData?.time)}
                      </p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-4">
                    <div className="bg-gray-200 p-3 rounded-full">
                      <AiOutlineEnvironment className="h-5 w-5 text-red-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Location</p>
                      <p className="text-lg font-medium text-gray-900">{eventData?.location}</p>
                    </div>
                  </div>

                  {/* Status */}
                  <div className="flex items-center gap-4 col-span-2">
                    <div className="bg-gray-200 p-3 rounded-full">
                      <FaRegFlag className="h-5 w-5 text-purple-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <span
                        className={`inline-block px-3 py-1 rounded-lg text-sm font-semibold ${eventData?.status === "upcoming"
                          ? "bg-green-200 text-green-800"
                          : eventData?.status === "completed"
                            ? "bg-blue-200 text-blue-800"
                            : eventData?.status === "suspended"
                              ? "bg-yellow-200 text-yellow-800"
                              : "bg-red-200 text-red-800"
                          }`}
                      >
                        {eventData?.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 items-center">
                {tickets?.map((ticket, index) => (
                  <div
                    className="shadow rounded-lg p-6 w-60 text-center text-white flex-grow"
                    style={{ background: getGradient(index) }}
                    key={index}
                  >
                    <div>
                      <p className="text-[20px] font-semibold mb-2 bg-[#ffffff33] px-3 py-1 rounded-full">
                        {ticket.category} Ticket
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <p>
                          Total: <strong>{ticket.noOfTickets}</strong>
                        </p>
                        <p>
                          Sold: <strong>{ticket.salesData.noOfTicketsSold}</strong>
                        </p>
                        <p>
                          Remaining: <strong>{ticket.noOfTicketsRemaining}</strong>
                        </p>
                        <p>
                          Revenue:{" "}
                          <strong>{`₦${formatAmount(ticket.salesData.totalSales)}`}</strong>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Insights */}
            <div className="grid lg:grid-cols-2 gap-4">
              <div>
                <h2>Ticket Sales vs. Availability</h2>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="sold" fill="#8884d8" name="Tickets Sold" />
                    <Bar dataKey="remaining" fill="#82ca9d" name="Tickets Remaining" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div>
                <h2>Revenue by Category</h2>
                <ResponsiveContainer width="100%" height={400}>
                  <PieChart>
                    <Pie
                      data={revenueData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {revenueData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* <div>
              <h2>Charge vs. Cost</h2>
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart>
                  <CartesianGrid />
                  <XAxis type="number" dataKey="cost" name="Cost" unit="₦" />
                  <YAxis type="number" dataKey="charge" name="Charge" unit="₦" />
                  <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                  <Legend />
                  <Scatter name="Tickets" data={chargeCostData} fill="#8884d8" />
                </ScatterChart>
              </ResponsiveContainer>
            </div> */}

            <EventAttendeeTable attendees={attendees} />

            {/* Footer Section */}
            <footer className="text-center mt-6 text-gray-600">
              <p>&copy; 2024 Event Insights. All Rights Reserved.</p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorEventDetailsPage;
