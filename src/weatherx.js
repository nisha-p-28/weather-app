import React, { useState } from 'react';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);

  const handleCityChange = (e) => {
    setCity(e.target.value);
  };

  const handleClick = async () => {
    if (!city) return;

    try {
      // 1. Get coordinates from Geocoding API
      const geoRes = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${`3d38f37afd8520d9bb4ff50e7778310e`}`);
      const geoData = await geoRes.json();
      if (!geoData.length) {
        alert("City not found");
        return;
      }

      const { lat, lon, name, country } = geoData[0];

      // 2. Get weather using lat/lon
      const weatherRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${`3d38f37afd8520d9bb4ff50e7778310e`}`);
      const weatherJson = await weatherRes.json();

      const weatherDetails = {
        city: name,
        country: country,
        temperature: weatherJson.main.temp,
        description: weatherJson.weather[0].description,
        feels_like: weatherJson.main.feels_like,
        humidity: weatherJson.main.humidity,
      };

      setWeatherData(weatherDetails);
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  return (
    <div className='weather-container'>
      <input
        type='text'
        placeholder='Enter City Name'
        value={city}
        onChange={handleCityChange}
      />
      <button onClick={handleClick}>Get Weather</button>

      {weatherData && (
        <div className='weather-info'>
          <h3>{weatherData.city}, {weatherData.country}</h3>
          <p><strong>Temperature:</strong> {weatherData.temperature} °C</p>
          <p><strong>Description:</strong> {weatherData.description}</p>
          <p><strong>Feels Like:</strong> {weatherData.feels_like} °C</p>
          <p><strong>Humidity:</strong> {weatherData.humidity}%</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
