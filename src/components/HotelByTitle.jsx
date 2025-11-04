import useFetch from "../useFetch";
const HotelByTitle =({hotelName})=>{
    const{data,error,loading}=useFetch(`https://backend-4-2-classwork1.vercel.app/hotels/${hotelName}`);
    console.log(data);
    return(
        <>
            <h2>Lake View</h2>
            {data?.map((hotel)=>{
                return(
                    <div>
                        <p><strong>Location:</strong>{hotel.location}</p>
                        <p><strong>Rating:</strong>{hotel.rating}</p>
                        <p><strong>Price Range:</strong>{hotel.priceRange}</p>
                    </div>
                )
            })}
        </>
    )
}
export default HotelByTitle;