import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import { useState } from 'react';

export default function SearchBox() {
    const [city, setCity] = useState("");
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
    const CITY_URL = "http://api.openweathermap.org/geo/1.0/direct";
    const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";

    async function getInfo() {
        let response = await fetch(`${CITY_URL}?q=${city}&appid=${API_KEY}`);
        let jsonRes = await response.json();
        let lat = jsonRes[0].lat;
        let lon = jsonRes[0].lon;

        let weatherRes = await fetch(`${WEATHER_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
        let weatherJsonRes = await weatherRes.json();
        console.log(weatherJsonRes);

        let result = {
            temp: weatherJsonRes.main.temp,
            maxTemp: weatherJsonRes.main.temp_max,
            minTemp: weatherJsonRes.main.temp_min,
            humidity: weatherJsonRes.main.humidity,
            feelsLike: weatherJsonRes.main.feels_like,
            description: weatherJsonRes.weather[0].description
        }

        console.log(result);
    }

    function handleInput(event) {
        setCity(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();
        console.log(city);
        getInfo();
        setCity("");
    }
    return (
        <>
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
        </>
    )
}