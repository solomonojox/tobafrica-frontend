import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AppContext } from '../Context/AppContext';

function ResetPassword() {
  const baseUrl = import.meta.env.VITE_API_BASE_URL
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const { notifySuccess, notifyError, showOverlay, hideOverlay } = useContext(AppContext);

  const handleSendResetCode = async (e) => {
    e.preventDefault();
    showOverlay();

    try {
      const res = await axios.patch(`${baseUrl}/api/User/sendVerificationCode`, { email });

      hideOverlay();
      notifySuccess(res.data.msg, { autoClose: 4000 });
      setTimeout(() => navigate('/reset-password/newpassword', { state: email }), 500);
    } catch (error) {
      console.log(error.response.data);
      hideOverlay();
      notifyError(error.response.data.msg, { autoClose: 4000 });
    }
  }

  const validation = !email ? true : false;

  return (
    <div className='bg-color h-screen flex items-center justify-center p-6 '>
      <div className='bg-white w-[500px] h-[500px] py-10 px-6 lg:p-10 rounded-lg grid place-items-center '>
        <div>
          <h1 className='text-2xl font-bold mb-2'>Reset Password</h1>
          <p>Kindly enter your email address so we can send you a link to reset your password</p>

          <form onSubmit={handleSendResetCode} className='mt-10 space-y-8 mb-4'>
            <input type="email" placeholder='Enter your email address' className='p-4 border rounded-lg w-[100%] focus:outline-none focus:border-primary' onChange={(e) => setEmail(e.target.value)} />
            <button disabled={validation} type='submit' className={`p-4 ${validation ? 'bg-gray-400' : 'bg-primary hover:bg-primary/80'} text-white rounded-lg w-[100%] mt-4`}>Reset Password</button>
          </form>

          <Link to={"/login"} className="text-primary">
            Back to login?
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ResetPassword