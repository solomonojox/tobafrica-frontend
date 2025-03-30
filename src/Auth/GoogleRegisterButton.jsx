import { useGoogleLogin } from '@react-oauth/google';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

import { FcGoogle } from "react-icons/fc";

function GoogleRegister() {
  const navigate = useNavigate()
  const location = useLocation();

  const login = useGoogleLogin({
    onSuccess: async (response) => {
      try {
        const res = await axios.post('https://tobafrica.onrender.com/api/auth/google', {
          token: response.credential,
          accountType: location.state
        });
    
        const data = res.data;
        localStorage.setItem('tobAfricaJwtToken', data.token);
        if(location.state === 'attendee'){
          navigate('/')
          // console.log('welcome Attendee')
        } else if(location.state === 'creator'){
          navigate('/creator-dashboard')
          // console.log('welcome Creator')
        }
        console.log('User:', data.user);
      } catch (error) {
        console.error('Error authenticating with Google:', error);
      }
    },  
    onError: (error) => {
      console.log('Error:', error);
    },
  })

//18
  return (
    <div>
      <button onClick={login} className="flex items-center p-3 h-[38px] w-[100%] border border-[#e5e7eb] rounded ">
        <FcGoogle className='text-[22px] '/>
        <p className='text-[14px] text-[3c4043] ml-[33%] '>Sign up with Google</p>
      </button>
    </div>
  );
}

export default GoogleRegister;