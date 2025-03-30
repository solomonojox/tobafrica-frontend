import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa6";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";


const Footer = () => {
  const navigate = useNavigate()
  return (
    <footer className="bg-primary text-white py-10 z-10">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 z-50">
        <div className="flex flex-wrap justify-between gap-6 md:gap-0">
          
          {/* Logo and Description */}
          <div className="max-w-xs mb-6">
            <img src={assets.logo} alt="logo" className="w-24 h-20 mb-4 bg-white p-4 rounded-xl" />
            <h2 className="text-2xl font-bold text-secondary">tobAfrica</h2>
            <p className="text-sm mt-2">
              Your ultimate destination for event tickets. Find your favorite events and book tickets easily!
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-secondary mb-2">Quick Links</h3>
            <ul className="space-y-1">
              <li><button onClick={() => navigate("/contact")} className="hover:text-secondary">About Us</button></li>
              <li><button onClick={() => navigate("/all-events")} className="hover:text-secondary">Events</button></li>
              <li><button onClick={() => navigate("#pricing")} className="hover:text-secondary">Pricing</button></li>
            </ul>
          </div>
          
          {/* Contact Information */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-secondary mb-2">Contact Us</h3>
            <p>Email: info@tobafrica.com</p>
            <p>Phone: +234 810 280 9730</p>
            <p>Address: Lagos Nigeria</p>
          </div>
          
          {/* Social Media Icons */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-secondary mb-2">Follow Us</h3>
            <div className="flex flex-col ">
              <a href="#facebook" className="text-secondary hover:text-white flex items-center gap-2"><FaFacebook /> Facebook</a>
              <a href="#twitter" className="text-secondary hover:text-white flex items-center gap-2"><FaTwitter /> Twitter</a>
              <a href="#instagram" className="text-secondary hover:text-white flex items-center gap-2"><FaInstagram /> Instagram</a>
            </div>
          </div>
        </div>

        <div className="text-center text-secondary mt-6 text-xs">
          © 2024 tobAfrica. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
