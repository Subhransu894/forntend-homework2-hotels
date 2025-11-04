import { useState } from "react";
const AddHotelForm = ()=>{
    const[formData,setFormData]=useState({
        name:"",
        category:"",
        location:"",
        rating:"",
        reviews:"",
        website:"",
        phoneNumber:"",
        checkInTime:"",
        checkOutTime:"",
        amenities:"",
        priceRange:"",
        reservationsNeeded:false,
        isParkingAvailable:false,
        isWifiAvailable:false,
        isPoolAvailable:false,
        isSpaAvailable:false,
        isRestaurantAvailable:false,
        photos:"",
    })
    const handleChange=(eve)=>{
        const{name,value,type,checked}=eve.target;
        setFormData((prevData)=>({
            ...prevData,[name]: type === "checkbox" ? checked : type === "number" ? Number(value) : value
        }))
    }
    const handleForm = async(eve)=>{
        eve.preventDefault();
        try {
            const response = await fetch("https://backend-4-2-classwork1.vercel.app/hotels",
                {
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify(formData)
                }
            );

            if(!response.ok){
                throw "Failed to add hotel"
            }

            const data = await response.json();
            console.log("Hotel Added", data);

        } catch (error) {
            console.log(error);
        }
    }
    return(
        <div>
            <h2>Add New Hotel</h2>
            <form onSubmit={handleForm}>
                <label htmlFor="nameInp">Name:</label>
                <br />
                <input type="text" name="name" id="nameInp" value={formData.name} onChange={handleChange}/>
                <br /><br />
                <label htmlFor="catInp">Category:</label>
                <br />
                <select name="category" id="catInp" onChange={handleChange}>
                    <option value="">Selected</option>
                    <option value="Budget">Budget</option>
                    <option value="Mid-Range">Mid-Range</option>
                    <option value="Luxury">Luxury</option>
                    <option value="Boutique">Boutique</option>
                    <option value="Resort">Resort</option>
                    <option value="Other">Other</option>
                </select>
                <br /><br />
                <label htmlFor="locInp">Location:</label>
                <br />
                <input type="text" name="location" id="locInp" value={formData.location} onChange={handleChange}/>
                <br /><br />
                <label htmlFor="rateInp">Rating:</label>
                <br />
                <input type="number" name="rating" id="rateInp" value={formData.rating} onChange={handleChange}/>
                  <br /><br />
                <label htmlFor="websiteInp">Website:</label>
                <br />
                <input type="text" name="website" id="websiteInp" value={formData.website} onChange={handleChange}/>
                <br /><br />
                <label htmlFor="phoneInp">PhoneNumber:</label>
                <br />
                <input type="text" name="phoneNumber" id="phoneInp" value={formData.phoneNumber} onChange={handleChange}/>
                <br /><br />
                <label htmlFor="checkInp">CheckIn:</label>
                <br />
                <input type="text" name="checkInTime" id="checkInp" value={formData.checkInTime} onChange={handleChange}/>
                <br /><br />
                <label htmlFor="checkOutInp">CheckOut:</label>
                <br />
                <input type="text" name="checkOutTime" id="checkOutInp" value={formData.checkOutTime} onChange={handleChange}/>
                <br /><br />
                <label htmlFor="amenityInp">Amenities:</label>
                <br />
                <input type="text" name="amenities" id="amenityInp" value={formData.amenities} onChange={handleChange}/>
                <br /><br />
                <label htmlFor="priceInp">PriceRange:</label>
                <br />
                <select name="priceRange" id="priceInp" onChange={handleChange}>
                    <option value="">Selected</option>
                    <option value="$$ (11-30)">$$ (11-30)</option>
                    <option value="$$$ (31-60)">$$$ (31-60)</option>
                    <option value="$$$$ (61+)">$$$$ (61+)</option>
                    <option value="Other">Other</option>
                </select>
                <br /><br />
                <input type="checkBox" name="reservationsNeeded" id="reserveInp" checked={formData.reservationsNeeded} onChange={handleChange}/>
                <label htmlFor="reserveInp">Reservation Needed</label>
                <br /><br />
                <input type="checkBox" name="isParkingAvailable" id="parkingInp" checked={formData.isParkingAvailable} onChange={handleChange}/>
                <label htmlFor="parkingInp">Is Parking Available</label>
                <br /><br />
                <input type="checkBox" name="isWifiAvailable" id="wifiInp" checked={formData.isWifiAvailable} onChange={handleChange}/>
                <label htmlFor="wifiInp">Is Wifi Available</label>
                <br /><br />
                <input type="checkBox" name="isPoolAvailable" id="poolInp" checked={formData.isPoolAvailable} onChange={handleChange}/>
                <label htmlFor="poolInp">Is Pool Available</label>
                <br /><br />
                <input type="checkBox" name="isSpaAvailable" id="spaInp" checked={formData.isSpaAvailable} onChange={handleChange}/>
                <label htmlFor="spaInp">Is Spa Available</label>
                <br /><br />
                <input type="checkBox" name="isRestaurantAvailable" id="restaurantInp" checked={formData.isRestaurantAvailable} onChange={handleChange}/>
                <label htmlFor="restaurantInp">Is Restaurant Avaialable</label>
                <br /><br />
                <label htmlFor="photoInp">Photos:</label>
                <br />
                <input type="text" name="photos" id="photoInp" value={formData.photos} onChange={handleChange}/>
                <br /><br />
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}
export default AddHotelForm;