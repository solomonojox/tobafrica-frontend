import { useState, useContext, useRef } from 'react';
import axios from 'axios';
import { AppContext } from '../../../Context/AppContext';
import { BsCloudUpload } from "react-icons/bs";
import NavbarDashboard from '../../../Components/Dashboards/NavbarDashboard';
import AttendeeSidebar from '../../../Components/Dashboards/Attendee/AttendeeSidebar';

function AttendeePhoto() {
    const baseUrl = import.meta.env.VITE_API_BASE_URL

    const jwtToken = localStorage.getItem('tobAfricaJwtToken')
    const { notifySuccess, notifyError, showOverlay, hideOverlay } = useContext(AppContext);

    const [profilePhoto, setProfilePhoto] = useState(null);
    const [uploading, setUploading] = useState(false);

    const handleIconClick = () => {
        document.getElementById('fileInput').click();
    };

    const handleFileChange = (e) => {
        setProfilePhoto(e.target.files[0]);
    };

    const handleUpload = async () => {
        if (profilePhoto.type !== 'image/jpeg' &&
            profilePhoto.type !== 'image/png' &&
            profilePhoto.type !== 'image/jpg') {
            return notifyError('Only JPG, PNG, and JPEG are allowed');
        }
        showOverlay();
        setUploading(true)


        const formData = new FormData();
        formData.append('profilePhoto', profilePhoto);

        try {
            const res = await axios.put(`${baseUrl}/api/User/uploadProfilePhoto`, formData, {
                headers: {
                    'Authorization': `Bearer ${jwtToken}`
                }
            });
            console.log(res.data);
            notifySuccess(res.data.msg);
            handleRefetch();
        } catch (error) {
            console.log(error);
            notifyError(error.response.data.msg);
        } finally {
            setUploading(false)
            hideOverlay()
        }
    };

    const validation = !profilePhoto

    const [sidebarOpen, setSidebarOpen] = useState(false)
    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen)
    }

    const childRef = useRef(null);
    const handleRefetch = () => {
        if (childRef.current) {
            childRef.current.refetch();
        }
    };

    return (
        <div >
            <NavbarDashboard toggleSidebar={toggleSidebar} ref={childRef} />

            <div className="flex">
                <AttendeeSidebar sidebarOpen={sidebarOpen} />

                <div className='mt-10 px-6 w-full grid items-center justify-center'>
                    <div className='grid grid-cols-1 justify-items-start mt-6'>
                        <h3 className='font-medium text-[16px] lg:text-[2vmax]'>Profile Photo</h3>
                        <p className='mb-4'>Upload your profile photo</p>
                        {/* <input type="file" onChange={handleFileChange} className='border' /> */}

                        <div className="w-[250px] border border-gray-400 p-6 text-center flex flex-col items-center justify-center my-6 ">
                            <BsCloudUpload onClick={handleIconClick} className="text-5xl mb-3 cursor-pointer text-gray-400" />
                            <input
                                id="fileInput"
                                type="file"
                                accept="image/*"
                                multiple={false}
                                title="Image"
                                className='hidden'
                                onChange={handleFileChange}
                            />

                            <p><span className='text-flushOrange-600'>Click to upload</span> JPG, PNG, JPEG</p>
                        </div>

                        <button onClick={handleUpload} disabled={validation} className={`${validation ? 'bg-gray-400 text-white' : 'bg-secondary cursor-pointer'} px-6 py-2 rounded-full `}>
                            {uploading ? 'Uploading...' : 'Upload'}
                        </button>
                        {profilePhoto && <img src={URL.createObjectURL(profilePhoto)} alt="profilephoto" className='w-40 mt-6' />}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AttendeePhoto