// weather.js
import axios from 'axios';
import React, { useState } from 'react';

export default function Weather() {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState();
    function handleCityChange(event) {
    setCity(event.target.value);
  }
    const fetchWeather = async () => {
        try {
            const response = await axios.get(`http://api.openweathermap.org/geo/1.0/direct?q=${city}&appid=${`3d38f37afd8520d9bb4ff50e7778310e`}`);
        setWeather(response.data);   
                console.log(weather);
 
        }
        catch(error) {
          console.log("Error fatching weather data", error);
        }
    }
    const handleClick = () => {
        fetchWeather();
    }
  return (
    <div className='weather-container'>
      <input type='text' placeholder='Enter City Name?' value={city} onChange={handleCityChange}/>
      <button onClick={handleClick}>Get Weather</button>
      {weather && <>
      <div className='weather-info'>
        <h3>{weather[0].name}, {weather[0].country}</h3>
        <p>Temperature: {weather.temp} °C</p>
      </div>
      </>}
    </div>
  );
}
