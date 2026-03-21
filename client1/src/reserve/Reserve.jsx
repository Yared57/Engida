import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import "./reserve.css"
import useFetch from "../hooks/useFetch"
import { faCircleXmark } from "@fortawesome/free-solid-svg-icons"
export const Reserve=({setOpen,hotelId})=>{
    const {data,loading,error}=useFetch(`http://localhost:5000/api/hotel/room/${hotelId}`)
    return (
        <div className="reserve">
            <div className="container">
                <FontAwesomeIcon 
                    icon={faCircleXmark} 
                    className="rClose" 
                    onclick={()=>setOpen(false)}/>
                <span>Select your rooms:</span>
                {data.map(item=>(
                    <div className="rItem">
                        <div className="rItemInfo">
                            <div className="rTitle">{item.title}</div>
                            <div className="rDesc">{item.description}</div>
                            <div className="rMax">Max people:<b>{item.maxPeople}</b></div>
                        </div>
                    </div>
                ))}
                
            </div>
        </div>
    )
}