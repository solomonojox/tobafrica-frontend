import { useState, useEffect } from 'react';

// AOS
import AOS from 'aos';
import 'aos/dist/aos.css';

// Components
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer';

// Icons
import { faqDetails } from '../Components/ContactPage/Faq';
import { IoIosArrowDropdown } from "react-icons/io";
import { IoIosArrowDropright } from "react-icons/io";
import WhatsApp from '../Components/WhatsApp';

function ContactPage() {
  const [contactModal, setContactModal] = useState(false)

  function handleModal() {
    setContactModal(true);
  }

  useEffect(() => {
    AOS.init({
      duration: 2000,
      easing: "ease-in-out",
      once: false,
    });
  }, []);

  const [isOpen, setIsOpen] = useState(false)
  const [id, setId] = useState(null)

  const handleIsOpen = (faq) => {
    setIsOpen(!isOpen)
    setId(faq)
  }
  
  return (
    <div>
      <Navbar />
      <img src="./images/know-more.png" alt="img" className='md:absolute md:top-24 md:right-20 md:max-w-[300px] hidden md:block  -z-0' />
      <div className='grid justify-center px-4 mt-10 ' >
        <div className='md:flex items-center z-10 '>
          <div>
            <h1 className='text-[5vmax] font-medium '>Want to know more?</h1>
            <h1 className='text-[5vmax] '>Reachout to us</h1>
            <button onClick={handleModal} className='bg-secondary mb-20 mt-10 px-6 py-2 rounded-lg font-medium cursor-pointer'>Contact Us</button>
          </div>
        </div>

        {/* Modal */}
        {contactModal && (
          <div className="z-50 bg-[#00000066] fixed top-0 left-0 w-[100%] h-[100%] flex items-center justify-center ">
            <div className='bg-white p-4 md:p-10 w-[300px] md:w-auto '>
              <div className="modal-header z-30 space-y-4">
                <div>
                  <h1 className='font-medium text-[18px] '>Email</h1>
                  <p>info@tobafrica.com</p>
                </div>

                <div>
                  <h1 className='font-medium text-[18px]'>Phone</h1>
                  <p>08102809730, 08158194393</p>
                </div>

                <div>
                  <h1 className='font-medium text-[18px]'>Address</h1>
                  <p>Plot 1, Block 1, House 1, Road 1, Area 1, Abuja</p>
                </div>

                <div>
                  <h1 className='font-medium text-[18px]'>Chat with us</h1>
                  <WhatsApp/>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setContactModal(false)}
                  className="bg-secondary cursor-pointer py-1 px-2 font-medium mt-2 al"
                >Close</button>
              </div>
            </div>
          </div>
        )}

        <div className='bg-white w-[100%] flex z-0 '>
          <div className='flex flex-col justify-center gap-4 px-5 text-[14px] my-20 md:w-[75vw] overflow-x-hidden bg-white '>
            <h1 className='text-[24px] font-medium '>Frequently asked questions</h1>

            {/* FAQ */}
            <div data-aos='fade-left' className='grid md:grid-cols-2 gap-4 '>
              {faqDetails.map((faq) => {
                return (
                  <div key={faq.id} className='border rounded-xl p-2 cursor-pointer '>
                    <div
                    className='flex items-center justify-between border-b py-2'
                    onClick={() => handleIsOpen(faq.id)} style={{transition: 'all 1s ease'}}>
                      <h1 className='font-medium w-[90%] '>{faq.question}</h1>
                      {id === faq.id && isOpen ? (
                        <div><IoIosArrowDropdown className='text-[30px] ' 
                          style={{transition: 'all 1s ease'}}/></div>
                        )
                        :
                        (<div><IoIosArrowDropright className='text-[30px] '
                          style={{transition: 'all 1s ease'}}/></div>
                        )
                      }
                    </div>
                    {id === faq.id && isOpen ? (
                      <p className={`py-2`}>{faq.answer}</p>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <div className='z-50'>
        <Footer />
      </div>
    </div>
  )
}

export default ContactPage