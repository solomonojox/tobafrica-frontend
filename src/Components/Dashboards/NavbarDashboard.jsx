/* eslint-disable react/prop-types */
import { useEffect, useState, forwardRef, useImperativeHandle, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { CgProfile } from "react-icons/cg";
import { IoMdLogOut } from "react-icons/io";
import { RiMenu4Fill } from "react-icons/ri";

import { assets } from '../../assets/assets';
import { api, useGetUserByIdQuery } from '../../Services/API/api';
import { useDispatch } from 'react-redux';

const NavbarDashboard = forwardRef(({ toggleSidebar }, ref) => {
    const tobAfricaUserId = JSON.parse(localStorage.getItem('tobAfricaUserId'));
    const navigate = useNavigate()
    const dispatch = useDispatch();

    const { data: user, refetch } = useGetUserByIdQuery(tobAfricaUserId);
    const userData = user?.userDto

    const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
    const [openProfile, setOpenProfile] = useState(false);
    const profileRef = useRef(null);

    useEffect(() => {
        const token = localStorage.getItem('tobAfricaJwtToken');

        if (token) {
            const decodedToken = JSON.parse(atob(token.split('.')[1]));
            if (decodedToken.exp * 1000 < Date.now()) {
                navigate('/home');
                localStorage.removeItem('tobAfricaJwtToken');
                localStorage.removeItem('tobAfricaUserId');
                localStorage.removeItem('tobAfricaUserAccountType');
            }
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('tobAfricaJwtToken')
        localStorage.removeItem('tobAfricaUserId')
        localStorage.removeItem('tobAfricaUserAccountType')
        localStorage.removeItem('tobAfricaUserEmail')
        localStorage.removeItem('activeAttendeeEventTab')
        localStorage.removeItem('activeCreatorEventAttendingTab')
        localStorage.removeItem('activeCreatorEventTab')
        navigate('/home')
    }

    // Close profile dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setOpenProfile(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [profileRef]);

    const navigateHomePage = () => {
        navigate('/home')
        dispatch(api.endpoints.getCreatorById.initiate(tobAfricaUserId));
    }

    useImperativeHandle(ref, () => ({
        refetch,
    }));

    return (
        <div className='sticky top-0 z-20'>
            {/* Mobile Menu Toggle */}
            <div className='md:hidden absolute right-5 top-5 z-30 font-bold'>
                <button onClick={() => { toggleSidebar(); setIsSideMenuOpen(!isSideMenuOpen) }} className='text-2xl transition-all'
                    style={isSideMenuOpen ? { transform: 'rotate(90deg)', color: 'black', transition: 'all 1s ease' } : { transition: 'all 1s ease' }}>
                    {isSideMenuOpen ? '✕' : <RiMenu4Fill className='text-3xl' />}
                </button>
            </div>

            {/* Desktop Navbar */}
            <div className="header py-2 px-5 w-full text-darkblue flex flex-col items-end border-b border-gray-300  md:px-10 transition-all bg-white  z-10" >
                <nav className='container mx-auto flex justify-between items-center transition-all relative'>
                    {/* Logo */}
                    <button onClick={navigateHomePage} className='text-2xl md:text-3xl font-medium'><img src={assets.logo} alt="logo" className='w-[70px] h-[40px]' /></button>

                    {/* Get started/Profile */}
                    <div className='hidden md:block'>
                        {userData ? (
                            <div>
                                {userData.profilePhoto ? (
                                    <div className='flex items-center gap-2'>
                                        <p className='font-medium text-[12px] '>{userData.name}</p>
                                        <div className='rounded-full w-[40px] h-[40px] flex items-center justify-center cursor-pointer overflow-hidden '
                                            onClick={() => setOpenProfile(!openProfile)}>
                                            <img src={userData.profilePhoto} alt="" className='w-[100%] h-[100%] object-cover ' />
                                        </div>
                                    </div>
                                ) : (
                                    <div className='flex items-center gap-2'>
                                        <p className='font-medium text-[12px] '>{userData.name}</p>
                                        <div className='bg-black rounded-full w-[40px] h-[40px] flex items-center justify-center cursor-pointer '
                                            onClick={() => setOpenProfile(!openProfile)}>
                                            <CgProfile className='text-[30px] text-white' />
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="hidden md:flex items-center gap-4">
                                <Link to='/login' className='border border-primary rounded-full px-5 py-2 w-[120px] flex items-center justify-center hover:bg-[#ddddfb] transition-all '>Login</Link>
                                <Link to='/signup' className='bg-primary rounded-full text-white px-5 py-2 w-[120px] flex items-center justify-center hover:bg-[#4c4ca0] '>Sign up</Link>
                            </div>
                        )}

                        {openProfile && (
                            <div ref={profileRef} className='absolute right-4 top-10 grid gap-2 bg-white p-4 rounded-md shadow-2xl border '>
                                <div className='flex items-center gap-2 cursor-pointer text-red-500 ' onClick={handleLogout}>
                                    <IoMdLogOut />
                                    <p>Logout</p>
                                </div>
                            </div>
                        )}
                    </div>
                </nav>
            </div>
        </div>
    );
});

NavbarDashboard.displayName = 'NavbarDashboard';

export default NavbarDashboard;