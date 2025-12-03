import { useState } from 'react';
import Details from './Details';

const Current_weather = ({item}) => {
    const [tempFormat, setTempFormat] = useState(false);
    const [more, setMore] = useState(false);
    
    return (
        <div className='flex justify-center bg-slate-200 p-10 '>
            <div className='flex flex-col w-fit h-fit bg-white justify-center p-5 rounded-2xl'>
                <div className='flex justify-between border-b border-gray-400 pb-2'>
                    <div className="">CURRENT WEATHER</div>
                    <div className="">{item?.location.localtime.split(" ")[1]}</div>
                </div>
                
                <div className='flex-col justify-center'>
                    <div className=''>
                        <div className='font-semibold text-3xl flex justify-center'>{item?.location.name}</div>
                        <div className='font-medium text-2xl flex justify-center'>{item?.location.country}</div>
                    </div>
                    <div className='flex space-x-10 border-b border-b-gray-400'>
                        <div className=' pt-10 '>
                            <div className='flex'>
                                <img src={item?.current.condition.icon} className='w-25 h-25'/>
                                <div className='pr-6 border-r border-gray-400'>
                                    <div className='text-2xl font-medium'>
                                        <span className='font-bold text-7xl'>{(tempFormat)?item?.current?.temp_c:item?.current?.temp_f}°</span>
                                        <span onClick={()=>setTempFormat(true)} className={`cursor-pointer ${tempFormat ? "text-black font-semibold" : "text-gray-500"}`}> C </span>
                                        |
                                        <span onClick={()=>setTempFormat(false)} className={`cursor-pointer ${!tempFormat ? "text-black font-semibold" : "text-gray-500"}`}> F</span>
                                    </div>
                                    <div className='font-medium'>
                                        Real Feel <span> {(tempFormat)?item?.current?.temp_c:item?.current?.temp_f}</span>°
                                    </div>
                                </div>
                            </div>
                            <div className='pb-5 text-xl font-medium'>
                                {item?.current.condition.text}
                            </div>
                        </div>
                        <div className="flex flex-col pt-10 space-y-3 pb-5 font-medium text-xl">
                            <div className="flex justify-between w-72">
                                <div>Humidity</div>
                                <div>{item?.current?.humidity}%</div>
                            </div>

                            <div className="flex justify-between w-72">
                                <div>Pressure</div>
                                <div>{item?.current?.pressure_mb} mb</div>
                            </div>

                            <div className="flex justify-between w-72">
                                <div>Wind</div>
                                <div>{item?.current?.wind_kph} km/h</div>
                            </div>

                            <div className="flex justify-between w-72">
                                <div>Cloud</div>
                                <div>{item?.current.cloud}%</div>
                            </div>
                        </div>
                    </div>
                </div>
                <button className='pt-2 cursor-pointer' onClick={()=>setMore(!more)}> {(more)?<span>HIDE</span>:<span>MORE</span>} DETAILS </button>
                {more && <Details item={item} />}
            </div>
        </div>
    );
};

export default Current_weather;