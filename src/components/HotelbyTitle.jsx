import useFetch from "../useFetch";

const HotelbyTitle = ({hotelName}) => {
    const {data, loading, error} = useFetch(`http://localhost:3000/hotels/${hotelName}`);
    console.log(data);
    

    return data ? (
        <div>
            <h2>{hotelName}</h2>
            <div>
                <p><strong>Location : </strong>{data.location}</p>
                <p><strong>Price Range : </strong>{data.priceRange}</p>
                <p><strong>Ratings : </strong>{data.rating}</p>
            </div>
        </div>
    ) : loading && <p>Loading...</p>
};

export default HotelbyTitle;