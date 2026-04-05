import "./new.scss";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import DriveFolderUploadOutlinedIcon from "@mui/icons-material/DriveFolderUploadOutlined";
import { useState } from "react";
import axios from "axios";
import { hotelInputs } from "../../formSource";
import useFetch from "../../hooks/useFetch";

const New = () => {
  const [files, setFiles] = useState("");
  const [info, setInfo] = useState({});
  const { data, loading, error } = useFetch("http://localhost:5000/api/rooms");
  const [rooms, setRooms] = useState([]);

  const handleSelect = (e) => {
    const value = Array.from(e.target.selectedOptions, (option) => option.value);
    setRooms(value); // This creates the flat array of IDs: ["id1", "id2"]
  };

  const handleChange = (e) => {
    // Fix: Convert 'featured' string value to a real Boolean for Mongoose
    const value = e.target.id === "featured" 
      ? e.target.value === "true" 
      : e.target.value;
      
    setInfo((prev) => ({ ...prev, [e.target.id]: value }));
  };

  const handleClick = async (e) => {
    e.preventDefault();

    try {
      // Fix: Convert FileList to Array to allow mapping
      const list = await Promise.all(
        Object.values(files).map(async (file) => {
          const data = new FormData();
          data.append("file", file);
          data.append("upload_preset", "upload");
          const uploadres = await axios.post(
            "https://api.cloudinary.com/v1_1/dkc3axnj1/image/upload",
            data
          );
          return uploadres.data.url;
        })
      );

      // Fix: Structure data to match Hotelschema exactly
      const newHotel = { 
        ...info, 
        rooms, 
        images: list // Renamed from 'photos' to 'images'
      };
      
      // If your input ID is 'price', manually map it here:
      if (newHotel.price) {
        newHotel.cheapestPrice = newHotel.price;
        delete newHotel.price;
      }

      // Using the singular path that successfully reached the server
      await axios.post("http://localhost:5000/api/hotel", newHotel, { withCredentials: true });
      alert("Hotel created successfully!");
    } catch (err) {
      console.log("Upload Error:", err.response?.data || err);
    }
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />
        <div className="top">
          <h1>Add New Hotel</h1>
        </div>
        <div className="bottom">
          <div className="left">
            <img
              src={
                files && files.length > 0
                  ? URL.createObjectURL(files[0])
                  : "https://t4.ftcdn.net/jpg/04/70/29/97/360_F_470299797_UD0eoVMMSUbHCcNJCdv2t8B2g1CZqFCc.jpg"
              }
              alt="preview"
            />
          </div>
          <div className="right">
            <form>
              <div className="formInput">
                <label htmlFor="fileInput">
                  Image: <DriveFolderUploadOutlinedIcon className="icon" style={{ cursor: "pointer" }} />
                </label>
                <input
                  type="file" // Corrected singular 'file'
                  id="fileInput" // Matches label htmlFor
                  multiple
                  onChange={(e) => setFiles(e.target.files)}
                  style={{ display: "none" }}
                />
              </div>

              {hotelInputs.map((input) => (
                <div className="formInput" key={input.id}>
                  <label>{input.label}</label>
                  <input
                    id={input.id}
                    onChange={handleChange}
                    type={input.type}
                    placeholder={input.placeholder}
                  />
                </div>
              ))}
              <div className="formInput">
                <label>Featured</label>
                <select id="featured" onChange={handleChange}>
                  <option value={true}>Yes</option>
                  <option value={false}>No</option>
                </select>
              </div>
              <div className="selectRooms">
                <label>Rooms</label>
                <select id="rooms" multiple onChange={handleSelect}>
                  {loading
                    ? "loading"
                    : data?.map((room) => (
                        <option value={room._id} key={room._id}>
                          {room.title}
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

export default New;