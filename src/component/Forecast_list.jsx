
const Forecast_list = ({item}) => {
    return (
        <div>
            <div className="flex justify-between border-b border-gray-400 p-2">
                <div className="pt-2 pr-5">
                    <div className="text-3xl font-semibold">{ new Date(item?.date_epoch * 1000).toLocaleDateString("en-US", { weekday: "short" })}</div>
                    <div className="text-gray-500 text-xl">{item?.date}</div>
                </div>
                <div className="flex justify-center px-5 pt-3">
                    <img src={item?.day.condition.icon} className="w-8 h-10 pt-2"/>
                    <div className="font-bold text-4xl">{item?.day.maxtemp_c}°</div>
                    <div className=" text-3xl pt-1">{item?.day.mintemp_c}°</div>
                </div>
                <div className="px-8">
                    <div className="text-2xl font-semibold">Weather</div>
                    <div className="flex">
                        <img src={item?.day.condition.icon} className="w-8 h-10 pt-2" />
                        <div className="flex justify-center pt-2.5 text-xl text-gray-500">{item?.day.condition.text}</div>
                    </div>
                </div>
                <div className="flex pl-5">
                    <img src="../../src/assets/img/humidity.png" className="w-8 h-10 pt-2" />
                    <div className="text-2xl font-medium text-gray-500">{item?.day.avghumidity}%</div>
                </div>
            </div>
        </div>
    );
};

export default Forecast_list;