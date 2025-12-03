import { useLocation } from "react-router-dom";
import Forecast from "../component/Forecast";

const DailyForecast = () => {
    const location = useLocation();
    const item = location.state || null;

    return (
        <div>
            {console.log(item)}
            <Forecast item={item}/>
        </div>
    );
};

export default DailyForecast;