/* eslint-disable react/prop-types */
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppContext } from '../../../../../Context/AppContext';

const FormTwo = ({ eventId, more, setAddTicketModal, onTicketCreated }) => {
  const baseUrl = import.meta.env.VITE_API_BASE_URL

  const navigate = useNavigate();
  const storedToken = localStorage.getItem('tobAfricaJwtToken');
  const { notifySuccess, notifyError, showOverlay, hideOverlay } = useContext(AppContext);

  const [ticketData, setTicketData] = useState({
    category: '',
    cost: '',
    terms: '',
    noOfTickets: ''
  });
  const addTicket = async (e) => {
    e.preventDefault();
  if(!ticketData.category || !ticketData.cost || !ticketData.terms || !ticketData.noOfTickets){
      notifyError('All fields are required')
      return
    }
    showOverlay();

    try{
      const res = await axios.post(`${baseUrl}/api/event/addTickets/${eventId}`, ticketData,
        {
          headers: {
            'Authorization': `Bearer ${storedToken}`,
            'Content-Type': 'application/json',
          }
        }
      )
      // console.log(res.data.ticket);
      hideOverlay();
      notifySuccess(res.data.msg, { autoClose: 4000 });
      if(more){
        setAddTicketModal(false);
        onTicketCreated();
      }
      // clear form
      setTicketData({
        category: '',
        cost: '',
        terms: '',
        noOfTickets: ''
      });
    } catch(error){
      console.log(error);
      hideOverlay();
      notifyError(error.response.data.msg, { autoClose: 4000 });
    }
  }
  
  return (
    <div className='bg-white lg:p-10 relative w-full'>
      {more && <h1 className='font-semibold absolute right-4 cursor-pointer bg-secondary text-black px-4 py-2 rounded-lg' onClick={() => setAddTicketModal(false)}>Close</h1>}
      <h2 className='text-2xl font-semibold mb-4'>Add Event Tickets</h2>

      <div>
        <form action="submit" onSubmit={addTicket} className='grid w-full gap-4'>
          <div>
            <input
              type="Text"
              placeholder='Enter Ticket Category eg. "VIP"'
              onChange={(e) => setTicketData({ ...ticketData, category: e.target.value })}
              className='border w-full p-4 rounded-xl outline-none focus:border-primary'
            />
          </div>
          <div>
            <input
              type="number"
              placeholder='Enter Ticket Price eg. 10000'
              onChange={(e) => setTicketData({ ...ticketData, cost: e.target.value })}
              className='border w-full p-4 rounded-xl outline-none focus:border-primary'
            />
          </div>
          <div>
            <input
              type="text"
              placeholder='Enter Ticket Terms eg. "Admits one person"' 
              onChange={(e) => setTicketData({ ...ticketData, terms: e.target.value })}
              className='border w-full p-4 rounded-xl outline-none focus:border-primary'
            />
          </div>
          <div>
            <input
              type="text" 
              placeholder='Enter available Ticket Quantity eg. 10' 
              onChange={(e) => setTicketData({ ...ticketData, noOfTickets: e.target.value })}
              className='border w-full p-4 rounded-xl outline-none focus:border-primary'
            />
          </div>
          <button type='submit' className='border border-primary hover:bg-primary hover:text-white px-6 py-2 rounded-full '>Add Ticket</button>
        </form>
      </div>
      <div className='flex justify-end mt-[20px] gap-4 '>
        {more ? null : <button onClick={() => navigate('/creator/events')} className='border border-primary px-6 py-2 rounded-full hover:bg-primary hover:text-white '>Close</button>}
      </div>
    </div>
  );
};

export default FormTwo;
