import { useState, useEffect} from "react";
import { Link } from "react-router-dom";
import Footer from "../component/Footer";

const Home = () => {
    const [location, setLocation] = useState("");
    const [str, setStr] = useState("");

    const WEATHER_API_KEY = "d0d3eed219316b96b41c8fb071ed65fb";

    useEffect(()=>{
        if (location.length < 1) {
            setStr([]);
            return;
        }

        fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=5&appid=${WEATHER_API_KEY}`)
        .then(res => res.json())
        .then(data => {
            console.log(data);
            setStr(data);
        })
        .catch(err => console.error(err));
        
    }, [location])

    return (
        <div className="h-screen">
            {/* <pre>{JSON.stringify(str, null, 2)}</pre> */}
            <div className="flex justify-center bg-slate-200 p-10 w-full">
                <div className="">
                    <Link to="/" className="flex justify-center text-3xl pt-50" > Weather </Link><br/>
                    <div className="flex justify-center">
                        <div className="flex flex-col justify-center">
                            <input className="w-xs flex justify-center" placeholder="Enter Location" onChange={(e)=>setLocation(e.target.value)}/>
                            <button ><Link to={`/weather/${location}`}>Submit</Link></button>
                            <div className="flex flex-col text-xl justify-center">
                                {str && str.map((item, index) => (
                                    <div key={index}><Link to={`/weather/${item.name}`} state={{ lat: item.lat, lon: item.lon }} >{item.name}</Link></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer/>
        </div>
    );
};

export default Home;