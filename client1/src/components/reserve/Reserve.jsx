import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import "./reserve.css"
import useFetch from "../../hooks/useFetch"
import { faCircleXmark } from "@fortawesome/free-solid-svg-icons"
import { useContext, useState } from "react";
import {SearchContext} from "../../context/SearchContext"
import axios from "axios";
import { useNavigate } from "react-router-dom";
export const Reserve = ({ setOpen, hotelId }) => {
  const naviagete=useNavigate()
  const [selectedRooms,setSelectedRooms]=useState([])
  const { data, loading, error } = useFetch(`http://localhost:5000/api/hotel/room/${hotelId}`);
  const {dates}=useContext(SearchContext)
  const handleSelect = (e) => {
    const checked = e.target.checked;
    const value = e.target.value;
    setSelectedRooms(checked ? [...selectedRooms,value]
        :selectedRooms.filter(item=>item!==value))
  };
  console.log(selectedRooms)

  const getDateRange=(startDate,endDate)=>{
    const start=new Date(startDate)
    const end=new Date(endDate)
    const date=new Date(start.getTime())
    let list=[]
    while(date<=end){
        list.push(new Date(date))
        date.setDate(date.getDate()+1)
    }
    return list
  }
const allDates=getDateRange(dates[0].startDate,dates[0].endDate)
const isAvailable=(roomNumber)=>{
    const isFound=roomNumber.unavailableDates.some(date=>
      allDates.includes(new Date(date).getTime)
    )
    return !isFound
}

  const handleClick= async ()=>{
      try{
          const results=await Promise.all(selectedRooms.map(roomID=>{
          return axios.patch(`http://localhost:5000/api/rooms/availabilty/${roomID}`,
              {dates:allDates}
          )
    
          }))
        const allSuccessful=results.every(res=>res.data.success)
        if(allSuccessful){
          alert("Successfully Booked A Room")
        }
        setOpen(false)
        naviagete("/")
      }catch(err){

      }
  }
  // ... (rest of your imports and functions)

  return (
    <div className="reserve">
      <div className="container">
        <FontAwesomeIcon
          icon={faCircleXmark}
          className="rClose"
          onClick={() => setOpen(false)}
        />
        <span>Select your rooms:</span>
        {loading ? (
          "Loading..."
        ) : (
          <>
            {data.map((item) => (
              <div className="rItem" key={item._id}>
                <div className="rItemInfo">
                  <div className="rTitle">{item.title}</div>
                  <div className="rDesc">{item.description}</div>
                  <div className="rMax">
                    Max people: <b>{item.maxPeople}</b>
                  </div>
                  <div className="rPrice">{item.price}</div>
                </div>
                <div className="rSelectRooms">
                  {item.roomNumber.map((roomNumber) => (
                    <div className="room" key={roomNumber._id}>
                      <label>{roomNumber.number}</label>
                      <input
                        type="checkbox"
                        value={roomNumber._id}
                        onChange={handleSelect}
                        disabled={!isAvailable(roomNumber)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
        
            <button onClick={handleClick} className="rButton">
              Reserve Now!
            </button>
          </>
        )}
      </div>
    </div>
  );
};