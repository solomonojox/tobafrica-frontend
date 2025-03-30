import { useState, useContext, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import axios from "axios";
// import GoogleSignIn from './GoogleButton';
import { AppContext } from "../Context/AppContext";
import { PiEye, PiEyeClosed } from "react-icons/pi";

import "../Styles/style.css";

function SignupCreator() {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profilePhoto] = useState("");
  const [code, setCode] = useState("");
  const [verifyModal, setVerifyModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const { notifySuccess, notifyError, showOverlay, hideOverlay } = useContext(AppContext);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleRegister = async (e) => {
    e.preventDefault();
    showOverlay();
    const registrationData = {
      accountType: location.state,
      name,
      phone,
      email,
      password,
      profilePhoto,
    };
    try {
      const response = await axios.post(`${baseUrl}/api/User/registerUser`, registrationData);
      notifySuccess(response.data.msg, { autoClose: 4000 });
      hideOverlay();
      setVerifyModal(true);
      setCountdown(60);
      setCanResend(false);
    } catch (error) {
      hideOverlay();
      notifyError(error.response.data.msg, { autoClose: 4000 });
      console.log(error.response.data);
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
      // console.log(err.response.data.msg)
      notifyError(err.response.data.msg, { autoClose: 4000 });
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

  const terms = () => {
    setIsChecked(!isChecked);
  };

  const validateTerms = !isChecked || !name || !phone || !email || !password ? true : false;
  const validate2 = !code;

  return (
    <div className="body p-5 bg-primary flex items-center justify-center md:h-[100dvh] fixed w-full ">
      <div className="flex flex-col w-[100%] bg-[white] rounded-2xl px-5 py-8 md:w-[500px] text-[12px] ">
        <h1 className="text-[20px] font-medium mb-2 ">You are Welcome,</h1>
        <p className="mb-4 font-semibold">Please Sign up</p>
        <form className="flex flex-col gap-2 " action="submit" onSubmit={handleRegister}>
          <div className="flex flex-col ">
            <input
              placeholder="Full Name"
              type="text"
              id="name"
              className="border p-3 rounded-lg w-[100%] outline-none focus:border-primary"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </div>
          <div className="flex flex-col ">
            <input
              placeholder="Phone number"
              type="text"
              id="phone"
              className="border p-3 rounded-lg w-[100%] outline-none focus:border-primary"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="phone"
            />
          </div>
          <div className="flex flex-col">
            <input
              placeholder="Email Address"
              type="email"
              id="email"
              className="border p-3 rounded-lg outline-none focus:border-primary"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          <div className="flex flex-col relative">
            <input
              placeholder="Password"
              type={showPassword ? "text" : "password"}
              id="password"
              className="border p-3 rounded-lg outline-none focus:border-primary"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="password"
            />

            {showPassword && (
              <PiEye
                className="  text-lg cursor-pointer absolute top-3 right-4"
                onClick={() => setShowPassword(!showPassword)}
              />
            )}
            {!showPassword && (
              <PiEyeClosed
                className="  text-lg cursor-pointer absolute top-3 right-4"
                onClick={() => setShowPassword(!showPassword)}
              />
            )}
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="acceptTerms" checked={isChecked} onChange={terms} />
            <label htmlFor="acceptTerms">Accept Terms and Condition</label>
          </div>

          <button
            disabled={validateTerms}
            type="submit"
            className={`text-white p-2 rounded-full font-medium ${
              validateTerms ? "bg-gray-400" : "bg-primary hover:bg-primary/90"
            }`}
          >
            Sign up
          </button>

          {/* <GoogleSignIn/> */}
        </form>

        <div className="flex items-center justify-center gap-2 my-2 w-[100%]">
          <div className="w-[30%] h-[1px] bg-primary opacity-20" />
          <p>Or</p>
          <div className="w-[30%] h-[1px] bg-primary opacity-20" />
        </div>
        <button
          type="submit"
          className="bg-white hover:bg-primary/80 hover:text-white text-primary border p-2 rounded-full font-medium w-[100%]"
          onClick={() => navigate("/attendee-signup", { state: "attendee" })}
        >
          Sign up as Attendee
        </button>

        <p className="text-center mt-4">
          Do you have an account?{" "}
          <Link to="/login" className="text-[red] font-bold hover:text-red-700">
            Sign in
          </Link>
        </p>
      </div>

      {verifyModal && (
        <div className="fixed top-0 left-0 w-[100vw] h-[100vh] bg-primary flex items-center justify-center p-4">
          <div className="bg-[white] p-6 md:p-10 rounded-2xl space-y-4">
            <p className="text-[20px] font-medium">Verify your email</p>
            <p className="text-[12px]">
              We have sent a verification code to{" "}
              <span className="text-primary font-bold">{email}</span>. Please verify your email to
              login.
            </p>
            <form action="submit" onSubmit={handleVerify} className="space-y-4">
              <input
                type="text"
                id="verificationCode"
                placeholder="Enter your verification code"
                className="border p-4 rounded-lg w-[100%] outline-none focus:border-primary"
                onChange={(e) => setCode(e.target.value)}
              />
              <button
                className={`${
                  validate2 ? "bg-gray-400" : "bg-primary hover:bg-primary/90"
                } text-white p-4 rounded-full font-medium w-[100%]`}
                disabled={validate2}
              >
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

export default SignupCreator;
