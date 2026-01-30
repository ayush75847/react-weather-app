import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import { useState } from 'react';

export default function SearchBox() {
    const [city, setCity] = useState("");

    function handleInput(event) {
        setCity(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();
        console.log(city);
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