import "./new.scss";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import { useState } from "react";
import useFetch from "../../hooks/useFetch";
import { roomInputs } from "../../formSource";
import axios from "axios";

const NewRoom = () => {
  const [info, setInfo] = useState({});
  const [hotelID, setHotelID] = useState(null);
  // FIX 1: Must be a string to use .split()
  const [rooms, setRooms] = useState(""); 

  const { data, loading, error } = useFetch("http://localhost:5000/api/hotel");

  const handleChange = (e) => {
    setInfo((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleClick = async (e) => {
    e.preventDefault();
    
    // FIX 2: Ensure room numbers are converted to Numbers to match your Schema
    const roomNumber = rooms.split(",").map((room) => ({ 
      number: Number(room.trim()) 
    }));

    try {
      await axios.post(`http://localhost:5000/api/rooms/${hotelID}`, 
        { ...info, roomNumber }, 
        { withCredentials: true }
      );
      alert("Room has been created!");
    } catch (err) {
      console.error("Server Error:", err.response?.data || err);
    }
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />
        <div className="top">
          <h1>Add New Room</h1>
        </div>
        <div className="bottom">
          <div className="right">
            <form>
              {roomInputs.map((input) => (
                <div className="formInput" key={input.id}>
                  <label>{input.label}</label>
                  <input
                    id={input.id}
                    type={input.type}
                    onChange={handleChange}
                    placeholder={input.placeholder}
                  />
                </div>
              ))}
              <div className="formInput">
                <label>Rooms</label>
                <textarea
                  onChange={(e) => setRooms(e.target.value)}
                  placeholder="give comma between room numbers (e.g., 101, 102)"
                />
              </div>
              <div className="formInput">
                <label>Choose A Hotel</label>
                <select id="hotelID" onChange={(e) => setHotelID(e.target.value)}>
                  {/* FIX 3: Default option ensures user has to select or state stays valid */}
                  <option value={null}>Select a hotel</option>
                  {loading
                    ? "loading"
                    : data?.map((hotel) => (
                        <option value={hotel._id} key={hotel._id}>
                          {hotel.name}
                        </option>
                      ))}
                </select>
              </div>
              <button onClick={handleClick}>Send</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewRoom;