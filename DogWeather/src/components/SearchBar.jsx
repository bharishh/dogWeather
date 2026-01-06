import {useState} from "react";

export default function SearchBar({onSearch}) {
    const [city, setCity] = useState("");

    return (
        <form onSubmit={(event) => {
            event.preventDefault();
            onSearch(city);
        }}>
            <input
            placeholder="ville"
            value={city}
            onChange={(event) => setCity(event.target.value)}/>

            <button>OK</button>

        </form>
    );
}