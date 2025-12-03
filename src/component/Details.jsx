
const Details = ({item}) => {
    {console.log(item)}
    return (
        <div className="flex justify-center">
            <div className="flex justify-center flex-col py-5 space-y-3 font-medium text-xl w-fit h-fit">
                <div className="flex justify-between w-xl">
                    <div>Sunrise</div>
                    <div>{new Date(item?.sys?.sunrise*1000).toLocaleTimeString([], { hour:'2-digit', minute: '2-digit', hour12:false})}</div>
                </div>
                <div className="flex justify-between w-xl">
                    <div>Sunset</div>
                    <div>{new Date(item?.sys?.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</div>
                </div>
                <div className="flex justify-between w-xl">
                    <div>Precipitation Value</div>
                    <div>{item?.current?.precip_mm} mm</div>
                </div>
                <div className="flex justify-between w-xl">
                    <div>Wind Chill</div>
                    <div>{item?.current?.windchill_c} °C</div>
                </div> 
                <div className="flex justify-between w-xl">
                    <div>Dew Point</div>
                    <div>{item?.current?.dewpoint_c} °C</div>
                </div>
                <div className="flex justify-between w-xl">
                    <div>Cloudiness</div>
                    <div>{item?.current?.cloud}%</div>
                </div>
                <div className="flex justify-between w-xl">
                    <div>Heat Index</div>
                    <div>{item?.current?.heatindex_c} °C</div>
                </div>
                <div className="flex justify-between w-xl">
                    <div>Wind Gust</div>
                    <div>{item?.current?.gust_kph} km/h</div>
                </div>
                <div className="flex justify-between w-xl">
                    <div>Visibility</div>
                    <div>{item?.current?.vis_km} km</div>
                </div>
                <div className="flex justify-between w-xl">
                    <div>Wind Direction</div>
                    <div>{item?.current?.wind_dir}</div>
                </div>
                <div className="flex justify-between w-xl">
                    <div>UV Index</div>
                    <div>{item?.current?.uv}</div>
                </div>
                <div className="flex justify-between w-xl">
                    <div>CO</div>
                    <div>{item?.current?.air_quality?.co} μg/m³</div>
                </div>

                <div className="flex justify-between w-xl">
                    <div>O<sub>3</sub></div>
                    <div>{item?.current?.air_quality?.o3}μg/m³</div>
                </div>
                <div className="flex justify-between w-xl">
                    <div>NO<sub>2</sub></div>
                    <div>{item?.current?.air_quality?.no2}μg/m³</div>
                </div>
                <div className="flex justify-between w-xl">
                    <div>SO<sub>2</sub></div>
                    <div>{item?.current?.air_quality?.so2}μg/m³</div>
                </div>
                <div className="flex justify-between w-xl">
                    <div>Air Quality</div>
                    <div>US: {item?.current?.air_quality?.['us-epa-index']}, UK: {item?.current?.air_quality?.['gb-defra-index']}</div>
                </div>
            </div>
        </div>
    );
};

export default Details;