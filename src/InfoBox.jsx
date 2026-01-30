import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import hotImage from './assets/Hot.webp';
import snowImage from './assets/Snow.webp';
import rainImage from './assets/Rain.webp';

import './InfoBox.css';


export default function InfoBox({ information }) {
    if (!information.city) {
        return null;
    }
    return (
        <>
            <Card sx={{ maxWidth: 345 }} className='weather-card'>
                <CardActionArea>

                    <CardMedia
                        component="img"
                        height="140"
                        image={information.temp < 5 ? snowImage : information.humidity>80? rainImage: hotImage}
                        alt="weather"
                        className='weather-image'
                    />

                    <CardContent>
                        <Typography gutterBottom variant="h5" className="city-name">
                            {information.city.toUpperCase()}
                        </Typography>

                        <div className="weather-info">
                            <Typography variant="body2">🌡 Temp: {information.temp}°C</Typography>

                            <Typography variant="body2">🔥 Max: {information.maxTemp}°C</Typography>

                            <Typography variant="body2">❄ Min: {information.minTemp}°C</Typography>

                            <Typography variant="body2">💧 Humidity: {information.humidity}%</Typography>

                            <Typography variant="body2">🤍 Feels Like: {information.feelsLike}°C</Typography>

                            <Typography variant="body2" className="description">
                                {information.description}
                            </Typography>
                        </div>
                    </CardContent>

                </CardActionArea>
            </Card>
        </>
    )
}