import { GoogleLogin } from '@react-oauth/google';
import { useNavigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AppContext } from '../Context/AppContext';
import axios from 'axios';

function GoogleSignIn() {
  const navigate = useNavigate()
  const location = useLocation();
  const { notifySuccess, notifyError, showOverlay, hideOverlay } = useContext(AppContext);
  
  const handleSuccess = async (response) => {
    showOverlay();
    try {
      const res = await axios.post('http://localhost:4000/api/auth/google', {
        token: response.credential,
        accountType: location.state
      });
  
      const data = res.data;
      localStorage.setItem('tobAfricaJwtToken', data.token);
      localStorage.setItem('userData', JSON.stringify(data));

      hideOverlay();
      notifySuccess(data.msg, { autoClose: 4000 });
      
      if(data.userDto.accountType === 'attendee'){
        navigate('/home')
        // console.log('welcome Attendee')
      } else if(data.userDto.accountType === 'creator'){
        navigate('/creator-dashboard/events', {state: data})
        // console.log('welcome Creator')
      }
      // console.log('User:', data.userDto);
    } catch (error) {
      console.error('Error authenticating with Google:', error.response.data);
      notifyError(error.response.data, { autoClose: 4000 });
      hideOverlay();
    }
  };

  const handleFailure = (error) => {
    console.log('Error:', error);
  };

  return (
    <div>
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleFailure}
      />
    </div>
  );
}

export default GoogleSignIn;