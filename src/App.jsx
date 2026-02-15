import { useEffect, useState } from 'react'
import PropsTypes from 'prop-types'

import './App.css'

// Images
import searchIcon from './assets/search.png';
import clearIcon from './assets/clear.png';
import cloudIcon from './assets/clouds.png';
import drizzleIcon from './assets/drizzle.png';
import rainIcon from './assets/rain.png';
import windIcon from './assets/wind.png';
import snowIcon from './assets/snow.png';
import humidityIcon from './assets/humidity.png';
import mist from './assets/mist.png'

const WeatherIconMap = {
  "01d" : clearIcon,
  "01n" : clearIcon,
  "02d" : cloudIcon,
  "02n" : cloudIcon,
  "03d" : drizzleIcon,
  "03n" : drizzleIcon,
  "04d" : drizzleIcon,
  "04n" : drizzleIcon,
  "09d" : rainIcon,
  "09n" : rainIcon,
  "10d" : rainIcon,
  "10n" : rainIcon,
  "13d" : snowIcon,
  "13n" : snowIcon,
  "50d" : mist,
  "50n" : mist
}

const WeatherDetails = ({icon, temp, city, country, lat, log, humidity, wind})=>{
  return (
    <>
      <div className='image'>
        <img src={icon} alt="clearicon" />
      </div>

      <div className='temp'>{temp}°c</div>
      <div className='city'>{city}</div>
      <div className='country'>{country}</div>

      <div className='cord'>
        <div>
          <span className='lat'>latitude</span>
          <span>{lat}</span>
        </div>
        <div> 
          <span className='log'>longitude</span>
          <span>{log}</span>
        </div>
      </div>

      <div className="data-container">
        <div className="element">
          <div className="img-container">
            <img src={humidityIcon} alt="humidity" className="icon" />
          </div>
          <div className="data">
            <div className="humidity-percent">{humidity}%</div>
            <div className="text">Humidity</div>
          </div>
        </div>
        <div className="element">
          <div className="img-container">
            <img src={windIcon} alt="wind" className="icon" />
          </div>
          <div className="data">
            <div className="wind-percent">{wind} km/h</div>
            <div className="text">wind speed</div>
          </div>
        </div>
      </div>
    </>
  );
};


WeatherDetails.propsTypes = {
  icon : PropsTypes.string.isRequired,
  temp : PropsTypes.number.isRequired,
  city : PropsTypes.string.isRequired,
  country : PropsTypes.string.isRequired,
  lat : PropsTypes.number.isRequired,
  log : PropsTypes.number.isRequired,
  humidity : PropsTypes.number.isRequired,
  wind : PropsTypes.number.isRequired,
}

function App() {


  let api_key="e593c47ae4d6d935057176c144414220";
  const [text,setText]=useState("London");
  const [icon,setIcon]=useState(snowIcon);
  const [temp,setTemp]=useState(0);

  const [city,setCity]=useState("");
  const [country,setCountry]=useState("");

  const [lat,setLat]=useState(0);
  const [log,setLog]=useState(0);
  const [humidity,setHumidity]=useState(0);
  const [wind,setWind]=useState(0);

  const [cityNotFound,setCityNotFound]=useState(false);
  const [loading,setLoading]=useState(false);

  const [error,setError]=useState(null)

  const search= async () => {
      setLoading(true);

      let url=`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=metric"`;


      try{
        let res= await fetch(url);
        let data = await res.json(res);
        console.log(data);

        if(data.cod === "404")
        {
          console.log("city not found");
          setCityNotFound(true);
          setLoading(false);
          return;
        }

        const Celsius=Math.floor( ( data.main.temp )-273.15);

        setHumidity(data.main.humidity);
        setWind(data.wind.speed);

        setTemp(Celsius);
        setCity(data.name);
        setCountry(data.sys.country);
        setLog(data.coord.lon);
        setLat(data.coord.lat);

        const weatherIconCode = data.weather[0].icon;
        setIcon(WeatherIconMap[weatherIconCode] || cloudIcon);
        setCityNotFound(false);

      }catch(error){
        console.log("An error Occured :",error.message);
        setError("An error occured while fetching weather data.")
      }
      finally{
        setLoading(false);
      }

  }

  const handleCity= (e) =>{
    setText(e.target.value);

  }

  const handleKeyDown = (e) => {
    if(e.key == "Enter"){
      search();

    }
  }

  useEffect(function(){
    search();
  },[])

  return (
    <>
      <div className='container'>
        <div className='input-container'>
          <input type="text"
            className='cityInput'
            placeholder='search city' 
            onChange={handleCity} 
            onKeyDown={handleKeyDown}
            value={text}/>
          <div className='search-icon' onClick={ () => search() }>
            <img src={searchIcon} alt="search" />
          </div>

        </div>

        { loading && <div className="loading-message">Loading...</div>}
        {error && <div className="error-message">{error}</div> }
        { cityNotFound && <div className="city-not-found">City not found</div> }

        {!loading && !cityNotFound && <WeatherDetails icon={icon} temp={temp} city={city} country={country} lat={lat} log={log} humidity={humidity} wind={wind} /> }

      </div>
    </>
  )
}
export default App
