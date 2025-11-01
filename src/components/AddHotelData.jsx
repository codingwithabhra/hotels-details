import React, { useState } from "react";

const AddHotelData = () => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    rating: "",
    website: "",
    phoneNumber: "",
    checkInTime: "",
    checkOutTime: "",
    amenities: "",
    priceRange: "",
    reservationsNeeded: "",
    isParkingAvailable: "",
    isWifiAvailable: "",
    isPoolAvailable: "",
    isSpaAvailable: "",
    isRestaurantAvailable: "",
    photos: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevstate) => ({
      ...prevstate,
      [name]: name === "rating" ? parseInt(value) : type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/hotels", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      console.log(response);
      
      if (!response.ok) {
        throw "Failed to add Hotel";
      }

      const data = await response.json();

      console.log("Added Hotel", data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Add New Hotel</h2>
      <form onSubmit={handleSubmit}>
        <label>Name :</label>
        <br />
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />{" "}
        <br />
        <br />
        <label>Category:</label>
        <br />
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="">Select category</option>
          <option value="Budget">Budget</option>
          <option value="Mid-Range">Mid-Range</option>
          <option value="Luxury">Luxury</option>
          <option value="Boutique">Boutique</option>
          <option value="Resort">Resort</option>
          <option value="Other">Other</option>
        </select>{" "}
        <br />
        <br />
        <label>Location :</label>
        <br />
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
        />{" "}
        <br />
        <br />
        <label>Rating :</label>
        <br />
        <input
          type="text"
          name="rating"
          value={formData.rating}
          onChange={handleChange}
        />{" "}
        <br />
        <br />
        <label>Reviews :</label>
        <br />
        <input
          type="text"
          name="reviews"
          value={formData.reviews}
          onChange={handleChange}
        />{" "}
        <br />
        <br />
        <label>Website :</label>
        <br />
        <input
          type="text"
          name="website"
          value={formData.website}
          onChange={handleChange}
        />{" "}
        <br />
        <br />
        <label>Phone No :</label>
        <br />
        <input
          type="text"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleChange}
        />{" "}
        <br />
        <br />
        <label>Check In Time :</label>
        <br />
        <input
          type="text"
          name="checkInTime"
          value={formData.checkInTime}
          onChange={handleChange}
        />{" "}
        <br />
        <br />
        <label>Check Out Time :</label>
        <br />
        <input
          type="text"
          name="checkOutTime"
          value={formData.checkOutTime}
          onChange={handleChange}
        />{" "}
        <br />
        <br />
        <label>Amenities :</label>
        <br />
        <input
          type="text"
          name="amenities"
          value={formData.amenities}
          onChange={handleChange}
        />{" "}
        <br />
        <br />
        <label>Price Range:</label>
        <br />
        <select
          name="priceRange"
          value={formData.priceRange}
          onChange={handleChange}
          required
        >
          <option value="">Select category</option>
          <option value="$$ (11-30)">$$ (11-30)</option>
          <option value="$$$ (31-60)">$$$ (31-60)</option>
          <option value="$$$$ (61+)">$$$$ (61+)</option>
          <option value="Other">Other</option>
        </select>{" "}
        <br />
        <br />
        <label htmlFor="reservationsNeeded">Reservation Needed - </label>
        <input
          type="checkbox"
          name="reservationsNeeded"
          id="reservationsNeeded"
          value="yes"
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="isParkingAvailable">Avail Parking - </label>
        <input
          type="checkbox"
          name="isParkingAvailable"
          id="isParkingAvailable"
          value="yes"
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="isWifiAvailable">Avail Wifi - </label>
        <input
          type="checkbox"
          name="isWifiAvailable"
          id="isWifiAvailable"
          value="yes"
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="isPoolAvailable">Avail Pool - </label>
        <input
          type="checkbox"
          name="isPoolAvailable"
          id="isPoolAvailable"
          value="yes"
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="isSpaAvailable">Avail Spa - </label>
        <input
          type="checkbox"
          name="isSpaAvailable"
          id="isSpaAvailable"
          value="yes"
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="isRestaurantAvailable">Avail Restaurant - </label>
        <input
          type="checkbox"
          name="isRestaurantAvailable"
          id="isRestaurantAvailable"
          value="yes"
          onChange={handleChange}
        />
        <br />
        <br />
        <label>Photos :</label>
        <br />
        <input
          type="text"
          name="photos"
          value={formData.photos}
          onChange={handleChange}
        />{" "}
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddHotelData;
