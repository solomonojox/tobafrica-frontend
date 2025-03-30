import { useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { AppContext } from '../Context/AppContext';

import { PiEye, PiEyeClosed } from "react-icons/pi";

function NewPassword() {
  const baseUrl = import.meta.env.VITE_API_BASE_URL
  const navigate = useNavigate();
  const location = useLocation();
  const { notifySuccess, notifyError, showOverlay, hideOverlay } = useContext(AppContext);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmPassword] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [email] = useState(location.state);

  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const handleNewPasswordSubmit = async (e) => {
    e.preventDefault();
    showOverlay();

    try {
      const res = await axios.patch(`${baseUrl}/api/User/resetPassword`, { email, verificationCode, newPassword, confirmNewPassword });
      notifySuccess(res.data.msg, { autoClose: 4000 });
      hideOverlay();
      localStorage.removeItem('tobAfricaJwtToken');
      setTimeout(() => navigate('/login'), 500);
    } catch (error) {
      console.log(error.response.data);
      notifyError(error.response.data.msg, { autoClose: 4000 });
      hideOverlay();
    }

  }

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleResendCode = async () => {
    if (!canResend) return; // Prevent resending if the button is not clickable

    showOverlay();
    try {
      const response = await axios.patch(`${baseUrl}/api/User/sendVerificationCode`, { email });
      notifySuccess(response.data.msg, { autoClose: 4000 });
      setCountdown(60);
      setCanResend(false);
    } catch (err) {
      console.log(err);
      notifyError(err.response.data.msg, { autoClose: 4000 });
    } finally {
      hideOverlay();
    }
  };

  const loginValidation = !verificationCode || !newPassword || !confirmNewPassword ? true : false;

  return (
    <div className='bg-color h-screen flex items-center justify-center'>
      <div className='bg-white w-[500px] h-[500px] py-10 px-6 lg:p-10 rounded-lg grid place-items-center '>
        <div>
          <h1 className='text-2xl font-bold mb-4'>Reset Password</h1>

          <form onSubmit={handleNewPasswordSubmit} className='mt-10 space-y-4'>
            <input type="text" placeholder='Enter verification code' autoComplete='off' className='p-4 border rounded-lg w-[100%] focus:outline-none  focus:border-primary'
              value={verificationCode} onChange={(e) => setVerificationCode(e.target.value)} />

            <div className='relative'>
              <input type={showPassword ? "text" : "password"} placeholder='Enter your new password' autoComplete='off' className='p-4 border rounded-lg w-[100%] focus:outline-none  focus:border-primary'
                value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />

              {showPassword && (
                <PiEye
                  className="  text-lg cursor-pointer absolute top-6 right-4"
                  onClick={() => setShowPassword(!showPassword)}
                />
              )}
              {!showPassword && (
                <PiEyeClosed
                  className="  text-lg cursor-pointer absolute top-6 right-4"
                  onClick={() => setShowPassword(!showPassword)}
                />
              )}
            </div>

            <div className='relative'>
              <input type={showPassword2 ? "text" : "password"} placeholder='Confirm your new password' autoComplete='off' className='p-4 border rounded-lg w-[100%] focus:outline-none focus:border-primary'
                value={confirmNewPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
              {showPassword2 && (
                <PiEye
                  className="  text-lg cursor-pointer absolute top-6 right-4"
                  onClick={() => setShowPassword2(!showPassword2)}
                />
              )}
              {!showPassword2 && (
                <PiEyeClosed
                  className="  text-lg cursor-pointer absolute top-6 right-4"
                  onClick={() => setShowPassword2(!showPassword2)}
                />
              )}
            </div>

            <button disabled={loginValidation} type='submit' className={`p-4 ${loginValidation ? 'bg-gray-400' : 'bg-primary hover:bg-primary/80'} text-white rounded-lg w-[100%] mt-4`}>Reset Password</button>
          </form>

          <p className='pt-6'>
            {`Didn't receive the code?`}{" "}
            <span
              disabled={!canResend}
              onClick={handleResendCode}
              className={`${canResend ? "text-primary font-bold cursor-pointer" : "text-gray-400"
                } cursor-default`}
            >
              {canResend ? "Resend code" : `Resend code in ${countdown}s`}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default NewPassword