/* eslint-disable react/prop-types */
import { useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../../../../../Context/AppContext";

const FormOne = ({ nextStep, setEventId }) => {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  // const cloudinaryId = import.meta.env.VITE_API_CLOUDINARY_ID
  const storedToken = localStorage.getItem("tobAfricaJwtToken");
  const { notifySuccess, notifyError, showOverlay, hideOverlay } = useContext(AppContext);

  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [amount, setAmount] = useState("");
  const [photo, setPhoto] = useState(null);
  const [isPhysical, setIsPhysical] = useState(true);

  const handlePhoto = (e) => {
    setPhoto(e.target.files[0]);
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    if (photo.type !== "image/jpeg" && photo.type !== "image/png" && photo.type !== "image/jpg") {
      return notifyError("Only JPG, PNG, and JPEG are allowed");
    }
    showOverlay();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);
    formData.append("description", description);
    formData.append("date", date);
    formData.append("time", time);
    formData.append("location", location);
    formData.append("isPhysical", isPhysical);
    formData.append("amount", amount);
    formData.append("photo", photo);

    // Save event to database
    try {
      const res = await axios.post(`${baseUrl}/api/event/addEvent`, formData, {
        headers: {
          Authorization: `Bearer ${storedToken}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setEventId(res.data.event.eventId);
      hideOverlay();
      notifySuccess(res.data.msg, { autoClose: 4000 });
      nextStep();
    } catch (error) {
      hideOverlay();
      notifyError(error.response.data.msg, { autoClose: 4000 });
      console.log(error.response?.data);
    }
  };

  const handleAddressClick = (addType) => {
    if (addType === "physical") {
      setIsPhysical(true);
    } else if (addType === "virtual") {
      setIsPhysical(false);
    }
  };

  function formatInput(input) {
    const formatNumber = (num) => {
      return `₦${Number(num).toLocaleString("en-US")}`;
    };

    // Check if the input contains a range (e.g., "2000 - 5000")
    if (input.includes("-")) {
      // Split the input into two parts (left and right of the dash)
      const parts = input.split("-").map((part) => part.trim());

      // Format both parts with commas and Naira sign
      const formattedRange = parts.map((num) => formatNumber(num));

      // Join the two parts back with a dash
      return formattedRange.join(" - ");
    } else {
      // If it's a single number, format it directly
      return formatNumber(input.trim());
    }
  }

  return (
    <div>
      <div className="w-[100%] ">
        <div className="border-b">
          <h1 className="font-medium text-[25px] lg:text-[2.8vmax]">Create Event</h1>
          <p>Fill out the form below to create an event</p>
        </div>

        <form action="submit" className=" grid py-10 space-y-10 text-[12px] ">
          <div className="space-y-2">
            <div>
              <h1 className="font-medium text-[16px] lg:text-[2.5vmax]">Event Info</h1>
              <p>Enter the basic information about the event</p>
            </div>

            <div className="flex flex-col md:flex-row justify-between gap-2">
              <input
                type="text"
                name="title"
                id="title"
                placeholder="Enter Event Title"
                className="p-4 border rounded-lg w-[100%] md:w-[50%] outline-none focus:border-primary "
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <select
                name="category"
                id="category"
                className="p-4 border rounded-lg w-[100%] md:w-[50%] outline-none focus:border-primary "
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="category">Select event category</option>
                <option value="fashion">Fashion and beauty</option>
                <option value="corporate">Corporate</option>
                <option value="entertainment">Entertainment</option>
                <option value="technology">Technology</option>
                <option value="religious">Religious</option>
                <option value="health">Health</option>
                <option value="sports">Sports</option>
                <option value="music">Music</option>
                <option value="others">Others</option>
              </select>
            </div>

            <div>
              <textarea
                type="text"
                name="description"
                placeholder="Enter event description"
                id="description"
                className="p-4 border rounded-lg w-[100%] outline-none focus:border-primary "
                onChange={(e) => setDescription(e.target.value)}
              />
              <div>
                <input
                  type="text"
                  name="title"
                  id="title"
                  placeholder="Enter Ticket range (eg. free or 100 - 500)"
                  className="p-4 border rounded-lg w-[100%] md:w-[50%] outline-none focus:border-primary "
                  onChange={(e) => {
                    if (e.target.value === "free" || e.target.value === "Free") {
                      setAmount(e.target.value);
                    } else {
                      setAmount(formatInput(e.target.value));
                    }
                  }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div>
              <h1 className="text-[16px] lg:text-[2.5vmax] font-medium">Event Flyer</h1>
              <p>Upload your event flyer</p>
            </div>
            <input
              type="file"
              name="flyer"
              id="flyer"
              className="p-4 w-[100%] border rounded-lg outline-none focus:border-primary "
              onChange={handlePhoto}
            />
          </div>

          <div className="space-y-2">
            <div>
              <h1 className="text-[16px] lg:text-[2.5vmax] font-medium">Date and Time</h1>
              <p>Select the date and time of the event</p>
            </div>
            <div className="flex justify-between gap-2">
              <input
                type="date"
                name="date"
                id="date"
                placeholder="Date date"
                className="p-4 border rounded-lg w-[100%] outline-none focus:border-primary "
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              <input
                type="time"
                name="time"
                id="time"
                className="p-4 border rounded-lg w-[100%] outline-none focus:border-primary "
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h1 className="text-[16px] lg:text-[2.5vmax] font-medium">Location Details</h1>
              <p>Select the location of the event</p>
            </div>
            <div className="space-x-2">
              <span
                className={`py-2 cursor-pointer px-8 border border-primary hover:bg-primary/10 rounded-full ${
                  isPhysical ? "bg-primary hover:bg-primary/80 text-white" : ""
                }`}
                onClick={() => handleAddressClick("physical")}
              >
                Physical
              </span>
              <span
                className={`py-2 cursor-pointer px-8 border border-primary hover:bg-primary/10 rounded-full ${
                  !isPhysical ? "bg-primary text-white hover:bg-primary/80" : ""
                }`}
                onClick={() => handleAddressClick("virtual")}
              >
                Virtual
              </span>
            </div>
            <input
              type="text"
              name="location"
              id="location"
              placeholder={isPhysical ? "Enter your event location" : "Enter your event link"}
              className="p-4 border rounded-lg w-[100%] outline-none focus:border-primary "
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
        </form>
      </div>
      <div className="flex justify-end mt-[20px] gap-4 ">
        <button
          onClick={handleCreateEvent}
          className="border border-primary hover:bg-primary/10 px-6 py-2 rounded-full "
        >
          Save and Continue
        </button>
      </div>
    </div>
  );
};

export default FormOne;
