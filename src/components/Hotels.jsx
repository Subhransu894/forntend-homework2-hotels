import { useState } from "react";
import useFetch from "../useFetch";
const Hotels = () =>{
    const[deleteMessage,setDeleteMessage]=useState(" ")
    const{data,error,loading}=useFetch("http://localhost:3000/hotels")
    // console.log(data)
    const handleDelete=async(hotelId)=>{
        try {
            const response = await fetch(`http://localhost:3000/hotels/${hotelId}`,{method:"DELETE"});
            if(!response.ok){
                throw "Failed to delete hotel"
            }
            const data = await response.json()

            if(data){
                setDeleteMessage("Hotel deleted successfully")
                window.location.reload()
            }
        } catch (error) {
            console.log(error)
        }
    }
    return(
        <>
            <h2>All Hotels</h2>
            <ul>
                {data?.map((hotel)=>(
                            <li key={hotel._id}>
                                {hotel.name}{" "} 
                                <button onClick={()=>handleDelete(hotel._id)}>Deleted</button> 
                            </li>
                       ))}
            </ul>
            <p>{deleteMessage}</p>
        </>
    )
}
export default Hotels;