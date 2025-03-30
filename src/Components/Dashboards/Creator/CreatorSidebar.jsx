/* eslint-disable react/prop-types */
import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Settings,
  CircleUser,
  CreditCard,
  LockKeyholeOpen,
  ImageUp,
  ChevronDown,
  ChevronRight,
  CalendarFold,
  Edit3Icon,
  PanelsTopLeft,
  Search,
} from 'lucide-react';

import { Link, useNavigate } from 'react-router-dom';
import '../../../Styles/customScrollbar.css';
import { useDispatch } from 'react-redux';
import { api } from '../../../Services/API/api';

const CreatorSidebar = ({ sidebarOpen }) => {
  // Get active path from URL
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const tobAfricaUserId = JSON.parse(localStorage.getItem('tobAfricaUserId'));
  const currentPath = window.location.pathname;

  // Initialize expanded state from localStorage or default
  const [expanded, setExpanded] = useState(() => {
    const saved = localStorage.getItem('sidebarExpanded');
    return saved ? JSON.parse(saved) : {};
  });

  // Navigation data structure
  const navigation = [
    {
      name: 'Dashboard',
      path: '/creator/dashboard',
      icon: LayoutDashboard
    },
    {
      name: 'My events',
      // path: '/creator/events',
      icon: CalendarFold,
      children: [
        { name: 'Created', path: '/creator/events', icon: Edit3Icon },
        { name: `Attending`, path: '/creator/events/attending', icon: PanelsTopLeft },
        { name: `Find`, path: '/all-events', icon: Search },
      ]
    },
    {
      name: 'Payments',
      path: '/student/subject',
      icon: CreditCard
    },
    {
      name: 'Settings',
      icon: Settings,
      children: [
        { name: 'Profile', path: '/creator/profile', icon: CircleUser },
        { name: 'Security', path: '/creator/security', icon: LockKeyholeOpen },
        { name: 'Photo', path: '/creator/photo', icon: ImageUp }
      ]
    }
  ];

  // Save expanded state to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('sidebarExpanded', JSON.stringify(expanded));
  }, [expanded]);

  // Check if a nav item or any of its children is active
  const isActive = (item) => {
    if (item.path) return currentPath === item.path;
    if (item.children) {
      return item.children.some(child => currentPath === child.path);
    }
    return false;
  };

  // Handle click on nav items
  const handleClick = (item) => {
    if (item.children) {
      toggleExpand(item.name);
    } else if (item.path) {
      dispatch(api.endpoints.getEventByCreatorId.initiate(tobAfricaUserId));
      dispatch(api.endpoints.getEventByCreatorId.initiate(tobAfricaUserId));
      dispatch(api.endpoints.getEventByAttendeeId.initiate(tobAfricaUserId));
      dispatch(api.endpoints.getDashboardSummary.initiate());
      dispatch(api.endpoints.getDashboardSales.initiate());
      navigate(item.path);
      localStorage.removeItem('activeCreatorEventTab');
      localStorage.removeItem('activeCreatorEventAttendingTab');
    }
  };

  // Toggle expansion of nav items with children
  const toggleExpand = (name) => {
    setExpanded(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem('tobAfricaJwtToken')
    localStorage.removeItem('tobAfricaUserId')
    localStorage.removeItem('tobAfricaUserAccountType')
    localStorage.removeItem('tobAfricaUserEmail')
    localStorage.removeItem('activeAttendeeEventTab')
    localStorage.removeItem('activeCreatorEventAttendingTab')
    localStorage.removeItem('activeCreatorEventTab')
    navigate('/home')
    window.location.reload()
  }

  return (
    <div>
      {/* Desktop */}
      <div className='lg:grid lg:grid-cols-[11rem_1fr]'>
        <div className="h-screen fixed overflow-y-auto w-44 border-r border-gray-200 hidden lg:flex flex-col transition-all duration-300 ease-in-out bg-white ">
          <nav className="flex-1 overflow-y-auto p-4 customScrollbar mt-5">
            {navigation.map((item) => (
              <div key={item.name} className="mb-2">
                <div
                  onClick={() => handleClick(item)}
                  className={`
                flex items-center justify-between p-2 rounded-lg cursor-pointer
                ${isActive(item) ? 'text-flushOrange-600 bg-gray-100' : 'text-gray-600 hover:bg-gray-100'}
                ${item.children ? 'mb-1' : ''}
              `}
                >
                  <div className="flex items-center gap-1">
                    {item.icon && <item.icon className="w-5 h-5" />}
                    <span>{item.name}</span>
                  </div>
                  {item.children && (
                    expanded[item.name] ?
                      <ChevronDown className="w-4 h-4" /> :
                      <ChevronRight className="w-4 h-4" />
                  )}
                </div>

                {item.children && (
                  <div className={`ml-6 space-y-1 ${expanded[item.name] ? 'block' : 'hidden'}`}>
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={`
                      p-2 rounded-lg flex items-center gap-1
                      ${currentPath === child.path ?
                            'text-flushOrange-600 bg-orange-50' :
                            'text-gray-600 hover:bg-gray-100'}
                    `}
                      >
                        {child.icon && <child.icon className="w-4 h-4" />}
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile */}
      <div className={`h-screen fixed overflow-y-auto pb-16 w-64 bg-white border-r border-gray-200 lg:hidden z-50 flex-col transition-all duration-300 ease-in-out ${sidebarOpen ? 'block' : 'hidden'}`}>
        <nav className="flex-1 overflow-y-auto p-4 customScrollbar">
          {navigation.map((item) => (
            <div key={item.name} className="mb-2">
              <div
                onClick={() => handleClick(item)}
                className={`
                flex items-center justify-between p-2 rounded-lg cursor-pointer
                ${isActive(item) ? 'text-flushOrange-600 bg-orange-50' : 'text-gray-600 hover:bg-gray-100'}
                ${item.children ? 'mb-1' : ''}
              `}
              >
                <div className="flex items-center gap-1">
                  {item.icon && <item.icon className="w-5 h-5" />}
                  <span>{item.name}</span>
                </div>
                {item.children && (
                  expanded[item.name] ?
                    <ChevronDown className="w-4 h-4" /> :
                    <ChevronRight className="w-4 h-4" />
                )}
              </div>

              {item.children && (
                <div className={`ml-6 space-y-1 ${expanded[item.name] ? 'block' : 'hidden'}`}>
                  {item.children.map((child) => (
                    <Link
                      key={child.path}
                      to={child.path}
                      className={`
                      p-2 rounded-lg flex items-center gap-1
                      ${currentPath === child.path ?
                          'text-flushOrange-600 bg-orange-50' :
                          'text-gray-600 hover:bg-gray-100'}
                    `}
                    >
                      {child.icon && <child.icon className="w-4 h-4" />}
                      {child.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Link onClick={handleLogout} className='ml-2 text-red-500 bg-gray-100 hover:bg-gray-200 p-2 rounded-md flex items-center gap-1'>Logout</Link>
        </nav>
      </div>

    </div>
  );
};

export default CreatorSidebar;

