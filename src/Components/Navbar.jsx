import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { nav_links } from "./Nav_Bar/Nav_links";
// import axios from "axios";

import { CgProfile } from "react-icons/cg";
import { IoMdLogOut } from "react-icons/io";
import { RiMenu4Fill } from "react-icons/ri";

import { assets } from "../assets/assets";
import { useDispatch } from "react-redux";
import { api, useGetUserByIdQuery } from "../Services/API/api";

function Navbar() {
  const tobAfricaUserId = JSON.parse(localStorage.getItem("tobAfricaUserId"));

  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem("tobAfricaJwtToken");

    if (token) {
      const decodedToken = JSON.parse(atob(token.split(".")[1]));
      if (decodedToken.exp * 1000 < Date.now()) {
        navigate("/home");
        localStorage.removeItem("tobAfricaJwtToken");
        localStorage.removeItem("tobAfricaUserId");
        localStorage.removeItem("tobAfricaUserAccountType");
      }
    }
  }, [navigate]);

  const { data: user } = useGetUserByIdQuery(tobAfricaUserId);
  const userData = user?.userDto;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("tobAfricaJwtToken");
    localStorage.removeItem("tobAfricaUserId");
    localStorage.removeItem("tobAfricaUserAccountType");
    localStorage.removeItem("tobAfricaUserEmail");
    localStorage.removeItem("tobAfricaUserData");
    localStorage.removeItem('activeAttendeeEventTab')
    localStorage.removeItem('activeCreatorEventAttendingTab')
    localStorage.removeItem('activeCreatorEventTab')
    window.location.reload();
  };

  const navigateToDashboard = () => {
    if (userData?.accountType === "attendee") {
      dispatch(api.endpoints.getUserById.initiate(tobAfricaUserId));
      dispatch(api.endpoints.getDashboardSummaryAttendee.initiate());
      navigate("/attendee/dashboard");
    } else if (userData?.accountType === "creator") {
      navigate("/creator/dashboard");
      dispatch(api.endpoints.getUserById.initiate(tobAfricaUserId));
      dispatch(api.endpoints.getDashboardSummary.initiate());
    }
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setOpenProfile(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileRef]);

  const handleNavigate = (path) => {
    dispatch(api.endpoints.getEvents.initiate());
    dispatch(api.endpoints.getUserById.initiate(tobAfricaUserId));
    navigate(path);
  };

  return (
    <div className="sticky top-0 z-20">
      {/* Mobile Menu Toggle */}
      <div className="md:hidden absolute right-5 top-5 z-30 font-bold">
        <button
          onClick={toggleMobileMenu}
          className="text-2xl transition-all"
          style={
            isMobileMenuOpen
              ? { transform: "rotate(90deg)", color: "black", transition: "all 1s ease" }
              : { transition: "all 1s ease" }
          }
        >
          {isMobileMenuOpen ? "✕" : <RiMenu4Fill className="text-3xl" />}
        </button>
      </div>

      {/* Desktop Navbar */}
      <div className="header py-5 px-5 w-full text-darkblue flex flex-col items-end border-b border-gray-300 md:px-10 transition-all bg-white z-10">
        <nav className="container mx-auto flex justify-between items-center transition-all relative">
          {/* Logo */}
          <div
            onClick={() => navigate("/home")}
            className="text-2xl md:text-3xl font-medium cursor-pointer"
          >
            <img src={assets.logo} alt="logo" className="w-[70px] h-[40px]" />
          </div>

          {/* Navbar links */}
          <ul
            className={`hidden md:flex md:gap-4 lg:gap-5 ${isMobileMenuOpen ? "block" : "hidden"
              } md:block transition-all font-medium`}
          >
            {nav_links.map((link) => (
              <li
                key={link.id}
                className={`hover:text-primary hover:border-b hover:border-primary transition-all cursor-pointer`}
                style={
                  location.pathname === link.path
                    ? { color: "darkblue", borderBottom: "1px solid" }
                    : null
                }
                onClick={() => handleNavigate(link.path)}
              >
                {link.title}
              </li>
            ))}
          </ul>

          {/* Get started/Profile */}
          <div className="hidden md:block">
            {userData ? (
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-medium text-[12px]">{userData.name}</p>
                  <div
                    className="rounded-full w-[40px] h-[40px] flex items-center justify-center cursor-pointer overflow-hidden"
                    onClick={() => setOpenProfile(!openProfile)}
                  >
                    {userData?.profilePhoto ? (
                      <img
                        src={userData.profilePhoto}
                        alt=""
                        className="w-[100%] h-[100%] object-cover"
                      />
                    ) : (
                      <CgProfile className="text-[30px]" />
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-4">
                <button
                  onClick={() => navigate("/login")}
                  className="border border-primary rounded-full px-5 py-2 w-[120px] flex items-center justify-center hover:bg-[#ddddfb] transition-all"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate("/signup")}
                  className="bg-primary rounded-full text-white px-5 py-2 w-[120px] flex items-center justify-center hover:bg-[#4c4ca0]"
                >
                  Sign up
                </button>
              </div>
            )}

            {openProfile && (
              <div
                ref={profileRef}
                className="absolute right-4 top-10 grid gap-2 bg-white p-4 rounded-md shadow-2xl border"
              >
                <div
                  className="flex items-center gap-2 cursor-pointer hover:text-primary hover:underline transition-colors"
                  onClick={navigateToDashboard}
                >
                  <CgProfile />
                  <p>Profile</p>
                </div>

                <div
                  className="flex items-center gap-2 cursor-pointer text-red-500 hover:text-red-700 hover:underline transition-colors"
                  onClick={handleLogout}
                >
                  <IoMdLogOut />
                  <p>Logout</p>
                </div>
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* Mobile Menu for home */}
      <div
        className={`md:hidden ${isMobileMenuOpen ? "right-0" : "right-[-100vw]"
          } h-[100vh] w-[100%] fixed z-20 right-0 top-0`}
        style={{ transition: "all 1s ease" }}
      >
        <div
          className="h-[100vh] w-[100vw] absolute z-20 right-0 top-0 bg-white flex justify-center items-center"
          style={{ boxShadow: "-1px 0px 5px rgba(0,0,0,0.3)" }}
        >
          <div className="flex flex-col items-start gap-10 font-medium text-blac">
            {userData ? (
              <div>
                {userData.profilePhoto ? (
                  <div className="grid gap-4">
                    <div className="rounded-full w-[40px] h-[40px] overflow-hidden flex items-center justify-center cursor-pointer">
                      <img
                        src={userData.profilePhoto}
                        alt=""
                        className="w-[100%] h-[100%] object-cover"
                      />
                    </div>
                    <p className="font-medium text-[12px]">{userData.name}</p>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    <div className="rounded-full w-[40px] h-[40px] flex items-center justify-center cursor-pointer">
                      <CgProfile className="text-[40px]" />
                    </div>
                    <p className="font-medium text-[12px]">{userData.name}</p>
                  </div>
                )}
              </div>
            ) : null}
            <button
              onClick={() => {
                navigate("/");
                toggleMobileMenu();
                dispatch(api.endpoints.getEvents.initiate());
                dispatch(api.endpoints.getUserById.initiate(tobAfricaUserId));
              }}
              className="border-b"
            >
              Home
            </button>
            <button
              onClick={() => {
                navigate("/all-events");
                toggleMobileMenu();
                dispatch(api.endpoints.getEvents.initiate());
                dispatch(api.endpoints.getUserById.initiate(tobAfricaUserId));
              }}
              className="border-b"
            >
              Find Events
            </button>
            <button
              onClick={() => {
                navigate("/contact");
                toggleMobileMenu();
                dispatch(api.endpoints.getEvents.initiate());
                dispatch(api.endpoints.getUserById.initiate(tobAfricaUserId));
              }}
              className="border-b"
            >
              Contact
            </button>

            {userData ? (
              <div className="flex gap-2">
                <button
                  onClick={navigateToDashboard}
                  className="border border-primary rounded-full flex justify-center w-32 py-2"
                >
                  Dashboard
                </button>
                <button
                  onClick={handleLogout}
                  className="border rounded-full flex justify-center w-32 py-2 bg-primary text-white"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    navigate("/login");
                    toggleMobileMenu();
                  }}
                  className="border border-primary rounded-full flex justify-center w-32 py-2"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    navigate("/signup");
                    toggleMobileMenu();
                  }}
                  className="bg-primary text-white rounded-full flex justify-center w-32 py-2"
                >
                  Sign up
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
