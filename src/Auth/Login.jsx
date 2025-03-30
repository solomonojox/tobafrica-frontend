import { useState, useContext, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "../Context/AppContext";
import axios from "axios";
import { PiEye, PiEyeClosed } from "react-icons/pi";
// import GoogleSignIn from './GoogleButton';

// style
import "../Styles/style.css";
import { useDispatch } from "react-redux";
import { api } from "../Services/API/api";

function Login() {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  // console.log(location.state)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [verifyModal, setVerifyModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const { notifySuccess, notifyError, showOverlay, hideOverlay } = useContext(AppContext);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleLogin = async (e) => {
    e.preventDefault();
    showOverlay();

    try {
      const response = await axios.post(`${baseUrl}/api/User/login`, {
        email,
        password,
      });

      localStorage.setItem("tobAfricaJwtToken", response.data.jwtToken);
      localStorage.setItem("tobAfricaUserEmail", response.data.userDto.email);
      localStorage.setItem("tobAfricaUserData", JSON.stringify(response.data.userDto));
      localStorage.setItem("tobAfricaUserId", JSON.stringify(response.data.userDto.userId));
      localStorage.setItem("tobAfricaUserAccountType", response.data.userDto.accountType);
      notifySuccess(response.data.msg, { autoClose: 4000 });
      hideOverlay();

      // Dispatch all fetch endpoints
      dispatch(api.endpoints.getEventByCreatorId.initiate(response.data.userDto.userId));
      dispatch(api.endpoints.getDashboardSummary.initiate());
      dispatch(api.endpoints.getDashboardSales.initiate());

      // Retrieve returnUrl from location.state
      const returnUrl =
        location.state?.returnUrl ||
        (response.data.userDto.accountType === "attendee" ? "/home" : "/creator/dashboard");

      setTimeout(() => {
        navigate(returnUrl);
      }, 1000);
    } catch (error) {
      if (error.response.data.msg === "Please verify your account") {
        setVerifyModal(true);
        setCountdown(60);
        setCanResend(false);
      }
      notifyError(error.response.data.msg, { autoClose: 4000 });
      hideOverlay();
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    showOverlay();

    try {
      const response = await axios.patch(`${baseUrl}/api/User/verifyAccount`, {
        email,
        code,
      });
      notifySuccess(response.data.msg, { autoClose: 4000 });
      hideOverlay();
      setVerifyModal(false);
      navigate("/login");
    } catch (err) {
      notifyError(err.response.data.msg, { autoClose: 4000 });
      console.log(err.response.data);
      hideOverlay();
    }
  };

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

  const loginValidation = !email || !password ? true : false;

  return (
    <div className="body p-5 bg-primary h-[100vh] flex items-center justify-center ">
      <div className="container bg-[white] rounded-2xl p-8 md:w-[500px] text-[12px] ">
        <h1 className="text-[20px] font-medium mb-10 ">You are Welcome,</h1>
        <p className="mb-4">Please Login</p>
        <form className="flex flex-col gap-4" action="submit" onSubmit={handleLogin}>
          <div className="flex flex-col">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              autoComplete="email"
              className="border p-5 rounded-lg outline-none focus:border-primary"
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          <div className="flex flex-col relative">
            <label htmlFor="password">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="********"
              className="border p-5 rounded-lg outline-none focus:border-primary"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />

            {showPassword && (
              <PiEye
                className="  text-lg cursor-pointer absolute top-10 right-4"
                onClick={() => setShowPassword(!showPassword)}
              />
            )}
            {!showPassword && (
              <PiEyeClosed
                className="  text-lg cursor-pointer absolute top-10 right-4"
                onClick={() => setShowPassword(!showPassword)}
              />
            )}
          </div>

          <Link to={"/reset-password"} className="text-red-600 w-26">
            Forgot password?
          </Link>
          <button
            disabled={loginValidation}
            type="submit"
            className={`${
              loginValidation ? "bg-gray-400" : "bg-primary hover:bg-[#3232b3]"
            } text-white p-4 rounded-full font-medium transition-all `}
          >
            Login
          </button>
          {/* <GoogleSignIn/> */}
        </form>

        <p className="text-center mt-4">
          {`Don't have an account?`}{" "}
          <Link to="/signup" className="text-primary hover:text-primary/80 font-medium">
            Sign up
          </Link>
        </p>
      </div>

      {verifyModal && (
        <div className="fixed top-0 left-0 w-[100vw] h-[100vh] bg-primary flex items-center justify-center p-4">
          <div className="bg-[white] p-6 md:p-10 rounded-2xl space-y-4">
            <p className="text-[20px] font-medium">Verify your email</p>
            <p className="text-[12px]">
              We have sent a verification code to <span className="text-secondary">{email}</span>.
              Please verify your email to login.
            </p>
            <form action="submit" onSubmit={handleVerify} className="space-y-4">
              <input
                type="text"
                id="verificationCode"
                placeholder="Enter your verification code"
                className="border p-4 rounded-lg w-[100%] outline-none focus:border-primary"
                onChange={(e) => setCode(e.target.value)}
              />
              <button className="bg-primary text-white p-4 rounded-full font-medium w-[100%]">
                Verify
              </button>
            </form>

            <p>
              {`Didn't receive the code?`}{" "}
              <span
                disabled={!canResend}
                onClick={handleResendCode}
                className={`${
                  canResend ? "text-primary font-bold cursor-pointer" : "text-gray-400"
                } cursor-default`}
              >
                {canResend ? "Resend code" : `Resend code in ${countdown}s`}
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;
