import { Link } from "react-router-dom";
import Forecast_list from "./Forecast_list";

const Forecast = ({item}) => {
    const week = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return (
        <div className='flex justify-center bg-slate-200 p-10 h-screen'>
            <div className="flex flex-col w-fit h-fit bg-white p-5 rounded-2xl">
                <div className="border-b border-gray-400 text-xl pb-2 font-medium">
                    3-Day's Weather Forecast
                </div>
                <div className="flex justify-between flex-col">
                    {[...Array(3)].map((_, id) => (
                        <Link to={`/weather/forecast/day`} state={item?.forecast?.forecastday?.[id]} key={id}><Forecast_list item={(item?.forecast?.forecastday?.[id])}/></Link>
                    ))}
                </div>
                
            </div>
        </div>
    );
};

export default Forecast;