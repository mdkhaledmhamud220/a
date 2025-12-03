import { Link, useLocation, useParams } from "react-router-dom";
import Footer from "../component/Footer";
import { useEffect, useState } from "react";
import Current_weather from "../component/Current_weather";

const Weather = () => {

    const { location } = useParams();
    const [str, setStr] = useState(null);
    const [str1, setStr1] = useState(null);
    const lat_lon = useLocation();
    const API_KEY = "4ed45d7cc247442f857231222251209";
    const [lat, setLat] = useState(lat_lon.state?.lat || "");
    const [lon, setLon] = useState(lat_lon.state?. lon || "");

    useEffect(()=>{
        fetch(`http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${location}&aqi=yes`)
        .then(res => res.json())
        .then(data => {
            console.log(data);
            setStr(data);
            if (!lat && data?.location?.lat) setLat(data.location.lat);
            if (!lon && data?.location?.lon) setLon(data.location.lon);
            console.log(lat, lon);
        })
        .catch(err => console.error(err));
        
    }, [])

    useEffect(()=>{
        if (!lat || !lon) return;
        fetch(`http://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${lat},${lon}&days=3`)    
        .then(res => res.json())
        .then(data => {
            console.log(data);
            setStr1(data);
        })
        .catch(err => console.error(err));
    },[lat, lon])


    return (
        <div className="flex justify-center flex-col  bg-slate-200 p-10 h-full w-full ">
            <Current_weather item={str}/>
            <div className="flex justify-center">
                <div className="flex-col justify-center">
                    <div className="border rounded-xl w-96"><Link className="flex justify-center text-3xl font-medium" to="/weather/forecast" state={str1}>Daily Forecast</Link></div>
                    <br/>
                    <div className="border rounded-xl w-96"><Link className="flex justify-center text-3xl font-medium" to="/">Another Search</Link></div>
                </div>
            </div>
            <Footer/>
        </div>
    );
};

export default Weather;
