import { useEffect, useState } from "react";
import { getCocktailsByFirstLetter } from "../services/api";

function AlphabeticPage(letter) {
    const [datos, setDatos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        try {
            setDatos(getCocktailsByFirstLetter(letter));
        } catch (err) {
            setError(err.message);
        } finally {
            setCargando(false);
        }
    }, []);
    if (cargando) return <p>Cargando datos...</p>;
    if (error) return <p>No se pudo cargar: {error}</p>;
    return (
        <section>
            <ul>
                {
                    datos.map((cocktail) => (<li key={cocktail.id}>{cocktail.name}</li>))
                }
            </ul>
        </section>
    );
}

export default AlphabeticPage;