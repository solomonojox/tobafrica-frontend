import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AppContext } from '../../../Context/AppContext';
import CreatorSidebar from '../../../Components/Dashboards/Creator/CreatorSidebar';
import NavbarDashboard from '../../../Components/Dashboards/NavbarDashboard';

function CreatorProfile() {
    const baseUrl = import.meta.env.VITE_API_BASE_URL
    const jwtToken = localStorage.getItem('tobAfricaJwtToken')

    const tobAfricaUserEmail = localStorage.getItem('tobAfricaUserEmail');
    const { notifySuccess, notifyError, showOverlay, hideOverlay } = useContext(AppContext);

    // Updates
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get(`${baseUrl}/api/User/getUserByEmail/${tobAfricaUserEmail}`)

                setName(res.data.userDto.name || '')
                setEmail(res.data.userDto.email || '')
                setPhone(res.data.userDto.phone || '')
            } catch (error) {
                console.error(error);
            }
        }

        fetchUser()
    }, [tobAfricaUserEmail, baseUrl]);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        showOverlay();
        setLoading(true)

        try {
            const res = await axios.put(`${baseUrl}/api/User/updateProfile`, {
                email,
                name,
                phone
            }, {
                headers: {
                    'Authorization': `Bearer ${jwtToken}`
                }
            })

            notifySuccess(res.data.msg)
        } catch (error) {
            notifyError(error.response.data.msg)
        } finally {
            setLoading(false);
            hideOverlay()
        }
    }

    const validation = !name || !email || !phone

    const [sidebarOpen, setSidebarOpen] = useState(false)
    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen)
    }

    return (
        <div >
            <NavbarDashboard toggleSidebar={toggleSidebar} />

            <div className="flex">
                <CreatorSidebar sidebarOpen={sidebarOpen} />

                <div className='px-6 mt-10 w-full '>
                    <div className='space-y-10 '>
                        <div className='items-center w-full justify-center flex flex-col'>
                            <h1 className='font-medium text-[16px] lg:text-[2vmax]'>Update profile</h1>
                            <p>You can change your profile details</p>
                            <form action='submit' onSubmit={handleUpdateProfile} className='space-y-2 flex flex-col w-full lg:w-1/2 mt-6'>
                                <input type="text" value={name} placeholder='Enter name' className='p-4 border border-gray-400 rounded-lg outline-none focus:border-secondary '
                                    name={name}
                                    onChange={(e) => setName(e.target.value)} />
                                <input type="email" value={email} placeholder='Enter email' className='p-4 border rounded-lg outline-none focus:border-secondary border-gray-400 '
                                    name={email}
                                    onChange={(e) => setEmail(e.target.value)} />
                                <input type="text" value={phone} placeholder='Enter phone number' className='p-4 border rounded-lg outline-none  focus:border-secondary border-gray-400 '
                                    name={phone}
                                    onChange={(e) => setPhone(e.target.value)} />
                                <button type='submit'
                                    disabled={validation}
                                    className={`${validation ? 'bg-gray-400' : 'bg-secondary cursor-pointer'} py-2 px-6 rounded-full`}>{loading ? 'Updating' : 'Update'}</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreatorProfile