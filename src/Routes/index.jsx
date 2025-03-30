// /* eslint-disable react/prop-types */
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// General Pages
import HomePage from '../Pages/HomePage';
import ContactPage from '../Pages/ContactPage';
import ErrorPage from '../Pages/ErrorPage';

// Auth pages
import Login from '../Auth/Login';
import Signup from '../Auth/Signup';
import SignupCreator from '../Auth/SignupCreator';
import SignupAttendee from '../Auth/SignupAttendee';
import ResetPassword from '../Auth/ResetPassword';
import NewPassword from '../Auth/NewPassword';
import EventPage from '../Pages/EventPage';
import EventDetails from '../Pages/EventDetails';

import Creator from '../Pages/CreatorDashboard/Creator';
import CreatorEventPage from '../Pages/CreatorDashboard/CreatorEventPage';
import CreatorSecurity from '../Pages/CreatorDashboard/Settings/CreatorSecurity';
import CreatorProfile from '../Pages/CreatorDashboard/Settings/CreatorProfile';
import CreatorPhoto from '../Pages/CreatorDashboard/Settings/CreatorPhoto';
import CreatorEventDetailsPage from '../Components/Dashboards/Creator/Events/CreatorEventDetailsPage';
import CreateEvent from '../Components/Dashboards/Creator/Events/CreateEvent';
import Test from '../Pages/Test';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { api } from '../Services/API/api';
import CreatorEventAttendingPage from '../Pages/CreatorDashboard/CreatorEventAttendingPage';

import Attendee from '../Pages/AttendeeDashboard/Attendee';
import AttendeeSecurity from '../Pages/AttendeeDashboard/Settings/AttendeeSecurity';
import AttendeeProfile from '../Pages/AttendeeDashboard/Settings/AttendeeProfile';
import AttendeePhoto from '../Pages/AttendeeDashboard/Settings/AttendeePhoto';
import AttendeeEventPage from '../Pages/AttendeeDashboard/AttendeeEventPage';

// Dshboards
// import CreatorDashboard from '../Pages/CreatorDashboard';
// import AttendeeDashboard from '../Pages/AttendeeDashboard';
// import CreateEvent from '../Dashboards/CreateEvent';
// import Profile from '../Dashboards/Profile';
// import CreatorEventDetailsPage from '../Dashboards/EventsComponents/CreatorEventDetailsPage';

// ProtectedRoute
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('tobAfricaJwtToken');
  return token ? children : children;
};
// <Navigate to="/login" />

const AllRoutes = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(api.endpoints.getEvents.initiate());
  }, [dispatch])

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to='/home' replace />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<ErrorPage />} />
        <Route path='/all-events' element={<EventPage />} />
        <Route path='/event-details' element={<EventDetails />} />

        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/creator-signup' element={<SignupCreator />} />
        <Route path='/attendee-signup' element={<SignupAttendee />} />
        <Route path='/reset-password' element={<ResetPassword />} />
        <Route path='/reset-password/newpassword' element={<ProtectedRoute><NewPassword /></ProtectedRoute>} replace />


        <Route path='/creator/dashboard' element={<ProtectedRoute><Creator /></ProtectedRoute>} />
        <Route path='/creator/events' element={<ProtectedRoute><CreatorEventPage /></ProtectedRoute>} />
        <Route path='/creator/events/attending' element={<ProtectedRoute><CreatorEventAttendingPage /></ProtectedRoute>} />
        <Route path='/creator/security' element={<ProtectedRoute><CreatorSecurity /></ProtectedRoute>} />
        <Route path='/creator/profile' element={<ProtectedRoute><CreatorProfile /></ProtectedRoute>} />
        <Route path='/creator/photo' element={<ProtectedRoute><CreatorPhoto /></ProtectedRoute>} />
        <Route path='/create-event' element={<CreateEvent />} />
        <Route path='/creator-dashboard/events/details/:eventId' element={<ProtectedRoute><CreatorEventDetailsPage /></ProtectedRoute>} />


        <Route path='/attendee/dashboard' element={<ProtectedRoute><Attendee /></ProtectedRoute>} />
        <Route path='/attendee/security' element={<ProtectedRoute><AttendeeSecurity /></ProtectedRoute>} />
        <Route path='/attendee/profile' element={<ProtectedRoute><AttendeeProfile /></ProtectedRoute>} />
        <Route path='/attendee/photo' element={<ProtectedRoute><AttendeePhoto /></ProtectedRoute>} />
        <Route path='/attendee/events/attending' element={<ProtectedRoute><AttendeeEventPage /></ProtectedRoute>} />

        <Route path='/test' element={<Test />} />

        {/* <Route path='/attendee-dashboard' element={<ProtectedRoute><AttendeeDashboard /></ProtectedRoute>} /> */}
      </Routes>
    </Router>
  );
};

export default AllRoutes;
