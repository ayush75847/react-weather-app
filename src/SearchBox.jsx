import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import { useState } from 'react';
import InfoBox from './InfoBox';
import './SearchBox.css';

export default function SearchBox() {

    const [city, setCity] = useState("");
    const [info, setInfo] = useState({});
    const [error, setError] = useState(false);

    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
    const CITY_URL = "http://api.openweathermap.org/geo/1.0/direct";
    const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";

    async function getInfo() {
        try {
            let response = await fetch(`${CITY_URL}?q=${city}&appid=${API_KEY}`);
            let jsonRes = await response.json();
            // console.log(jsonRes);

            const matchedPlace = jsonRes.find(
                place => place.name.toLowerCase() === city.toLowerCase()
            );

            if (!matchedPlace) {
                throw new Error("City Not Found");
            }
            let {lat, lon}= matchedPlace;

            let weatherRes = await fetch(`${WEATHER_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
            let weatherJsonRes = await weatherRes.json();
            //console.log(weatherJsonRes);

            let result = {
                city: city,
                temp: weatherJsonRes.main.temp,
                maxTemp: weatherJsonRes.main.temp_max,
                minTemp: weatherJsonRes.main.temp_min,
                humidity: weatherJsonRes.main.humidity,
                feelsLike: weatherJsonRes.main.feels_like,
                description: weatherJsonRes.weather[0].description
            }

            setInfo(result);
            //console.log(result);
            setError(false);

        } catch (err) {
            setInfo({});
            setError(true);
        }
    }

    function handleInput(event) {
        setCity(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();
        getInfo();
        setCity("");
    }
    return (
        <>
            <div className="search-container">


                <h2>Search City for Weather</h2>
                <form action="" onSubmit={handleSubmit}>
                    <TextField
                        id="city"
                        label="City Name"
                        variant="outlined"
                        value={city}
                        onChange={handleInput}
                        required />
                    <br /><br />
                    <Button variant="contained" endIcon={<SendIcon />} type='submit'>
                        Search
                    </Button>
                </form>
                <br />
                {error && (
                    <div className="error-message">
                        <span className="error-icon">⚠️</span>
                        <p>Place Not Found!</p>
                        <span className="error-subtext">Please check the city name and try again.</span>
                    </div>
                )}

                <InfoBox information={info} />
            </div>
        </>
    )
}