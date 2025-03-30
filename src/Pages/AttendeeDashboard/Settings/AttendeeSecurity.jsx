import axios from "axios";
import AttendeeSidebar from '../../../Components/Dashboards/Attendee/AttendeeSidebar';
import { useContext, useState } from "react";
import { AppContext } from "../../../Context/AppContext";
import NavbarDashboard from "../../../Components/Dashboards/NavbarDashboard";

const AttendeeSecurity = () => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL;
    const jwtToken = localStorage.getItem('tobAfricaJwtToken');

    const tobAfricaUserEmail = localStorage.getItem('tobAfricaUserEmail');
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');

    const { notifySuccess, notifyError, showOverlay, hideOverlay } = useContext(AppContext);

    const handlePasswordChange = async (e) => {
        // const password = await navigator.credentials.get({ password: true });
        showOverlay();
        e.preventDefault();

        try {
            const res = await axios.patch(`${baseUrl}/api/User/changePassword`, {
                email: tobAfricaUserEmail,
                currentPassword,
                newPassword
            }, {
                headers: {
                    'Authorization': `Bearer ${jwtToken}`
                }
            })

            notifySuccess(res.data.msg, { autoClose: 4000 });

            setCurrentPassword('');
            setNewPassword('');
        } catch (error) {
            notifyError(error.response.data.msg, { autoClose: 4000 });

            setCurrentPassword('');
            setNewPassword('');
        } finally {
            hideOverlay()
        }
    }

    const validation = !currentPassword || !newPassword

    const [sidebarOpen, setSidebarOpen] = useState(false)
    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen)
    }

    return (
        <div >
            <NavbarDashboard toggleSidebar={toggleSidebar} />

            <div className="w-full flex ">
                <AttendeeSidebar sidebarOpen={sidebarOpen} />

                <div className="mt-10 px-6 flex flex-col items-center w-full justify-center">
                    <h1 className='font-medium text-[16px] lg:text-[2vmax]'>Update Password</h1>
                    <p>You can change your Password</p>

                    <div className='bg-white mt-6 '>
                        <form action='submit' onSubmit={handlePasswordChange} className='space-y-4'>
                            <input type="text" placeholder="Enter Current Password"
                                value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)}
                                autoComplete='password'
                                className='p-4 border border-gray-400 rounded-lg w-[350px] outline-none focus:border-secondary ' />
                            <input type="text" placeholder="Enter New Password"
                                value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                                autoComplete='new-password'
                                className='p-4 border border-gray-400 rounded-lg w-[350px] block outline-none focus:border-secondary ' />

                            <button type="submit"
                                disabled={validation}
                                className={`px-6 py-2 ${validation ? 'bg-gray-400 text-white' : 'bg-secondary cursor-pointer'} rounded-lg `}>Update password</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AttendeeSecurity