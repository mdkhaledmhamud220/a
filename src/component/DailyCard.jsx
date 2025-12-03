import { useLocation } from "react-router-dom";

const DailyCard = () => {
    const location = useLocation();
    const item = location.state || null;
    const dayName = new Date(item.date_epoch * 1000).toLocaleDateString("en-US", { weekday: "short" });
    const date = new Date(item.date_epoch * 1000).toLocaleDateString();
    console.log(item);
    return (
        <div className="w-screen h-screen flex justify-center">
            <div className="w-2xl h-fit bg-white rounded-xl shadow-md overflow-hidden p-6 space-y-4">
                
                <div className="flex justify-between items-center border-b pb-2">
                    <div className="font-semibold">{dayName}</div>
                    <div className="text-gray-500">{date}</div>
                </div>

                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                    <img 
                        src={item.day.condition.icon} 
                        alt={item.day.condition.text} 
                        className="w-12 h-12"
                    />
                    <div className="text-4xl font-bold">{item.day.maxtemp_c}°C</div>
                    </div>
                    <div className="text-right text-gray-700 space-y-1">
                    <div>RealFeel® {item.day.feelslike_c}°C</div>
                    <div>RealFeel Shade™ {item.day.feelslike_c}°C</div>
                    </div>
                </div>

                <div className="text-gray-600">{item.day.condition.text}</div>

                <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                    <div>Max UV Index: {item.day.uv} (Low)</div>
                    <div>Precipitation: {item.day.totalprecip_mm} mm</div>
                    <div>Wind: {item.day.maxwind_kph} km/h</div>
                    <div>Cloud Cover: {item.day.cloud}%</div>
                    <div>Rain: {item.day.totalprecip_mm} mm</div>
                    <div>Hours of Rain: {item.day.daily_will_it_rain ? 3 : 0}</div>
                </div>
            </div>
        </div>
    );
};

export default DailyCard;