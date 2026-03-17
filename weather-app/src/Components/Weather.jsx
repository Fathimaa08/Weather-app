import React, { useEffect, useRef, useState } from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import icon2 from '../assets/icon2.png'
import icon3 from '../assets/icon3.png'
import icon4 from '../assets/icon4.png'
import icon5 from '../assets/icon5.png'
import sun from '../assets/sun.png'
import humidity from '../assets/humidity.png'
import wind from '../assets/wind.png'
import scattered from '../assets/scattered.png'
import sunshower from '../assets/sunshower.png'
import snowflake from '../assets/snowflake.png'
import fog from '../assets/fog.png'




const Weather = () => {

  const inputRef = useRef()

  const [weatherData, setWeatherData] = useState(false);

  const allicons ={
    "01d" : icon2,
    "01n" : icon2,
    "02d" : icon3,
    "02n" : icon3,
    "03d" : icon4,
    "03n" : icon4,
    "04d" : icon5,
    "04n" : icon5,
    "05d" :sun,
    "05n" :sun,
    "06d" :scattered,
    "06n" :scattered,
    "07d" :snowflake,
    "07n" :snowflake,
    "08d" :fog,
    "08n" :fog,
    "09d" :sunshower,
    "09n" :sunshower
    


  }

  const search = async (city)=>{

    if(city === ""){
      alert("Enter City Name ");
      return;
    }
    try{
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

      const response = await fetch(url);
      const data = await response.json();

      if(!response.ok){
        alert(data.message);
        return;
      }
      console.log(data);
      const icon = allicons[data.weather[0].icon] || sun;
       setWeatherData({
        humidity:data.main.humidity,
        windSpeed:data.wind.speed,
        temperature:Math.floor(data.main.temp),
        location:data.name,
        icon: icon
       })
    }catch(error){
      setWeatherData(false);
      console.error("Error in fetching weather data");

    }
    
  }

  useEffect(()=>{
    search("Kollam");
  },[])

  // const iconUrl = weatherData
  // ? `https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`
  // : "";
  return (
    <div className='weather'>
        <div className='search-bar'>
            <input ref={inputRef} type='text' placeholder='search'/>
            <img src={search_icon} alt='' onClick={()=>search(inputRef.current.value)}/>
        </div>
        {weatherData?<>

        <img src={weatherData.icon} alt="" className='weather-icon'/>
        <p className='temperature'>{weatherData.temperature}°c</p>
        <p className='location'>{weatherData.location}</p>
        <div className='weather-data'>
          <div className='col'>
            <img src={humidity} alt="" />
          <div>
          <p>{weatherData.humidity} %</p>
          <span>Humidity</span>

        </div>
        </div>
       
        <div className="col">
          <img src={wind} alt="" />
        <div>
        <p>{weatherData.windSpeed} Km/h</p>
        <span>Wind Speed</span>
    </div>
    </div>
    </div>
    </>:<></>}
    </div>
  )
}

export default Weather
